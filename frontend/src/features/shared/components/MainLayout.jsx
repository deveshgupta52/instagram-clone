import React, { useState, useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router'
import Sidebar from './Sidebar'
import Topbar from './Topbar'
import Bottombar from './Bottombar'
import SearchDrawer from '../../search/components/SearchDrawer'
import Notification from '../../notification/components/Notification'
import { useLocation as useNearbyLocation } from '../../nearest-user/hooks/useLocation'
import { useSelector, useDispatch } from 'react-redux'
import { getSocket, connectSocket } from '../services/socket.service'
import { setCurrentUserLocation, updateUserLocation } from '../../nearest-user/location.slice'

const MainLayout = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [isNotifOpen, setIsNotifOpen] = useState(false)
  const location = useLocation()
  const loggedInUser = useSelector((state) => state.auth.user)
  const dispatch = useDispatch()
  
  // Close drawers when route changes
  useEffect(() => {
    setIsSearchOpen(false)
    setIsNotifOpen(false)
  }, [location.pathname])
  
  const toggleSearch = () => {
    setIsSearchOpen(!isSearchOpen)
    setIsNotifOpen(false)
  }

  const toggleNotif = () => {
    setIsNotifOpen(!isNotifOpen)
    setIsSearchOpen(false)
  }

  // Location Tracking Logic
  const watchIdRef = useRef(null);
  const lastUpdateRef = useRef(0);
  const { fetchNearbyUsers, handleUpdateLocation } = useNearbyLocation()

  const startTracking = () => {
    if (watchIdRef.current !== null) return;
    const currentSocket = getSocket();
    if (currentSocket) {
      currentSocket.emit("start-location-tracking", loggedInUser?._id);
    }

    watchIdRef.current = navigator.geolocation.watchPosition((position) => {
      const now = Date.now();
      const { latitude, longitude } = position.coords;
      dispatch(setCurrentUserLocation({ latitude, longitude }));

      if (now - lastUpdateRef.current > 10000) {
        const activeSocket = getSocket();
        if (activeSocket) {
          activeSocket.emit("update-location", {
              userId: loggedInUser?._id,
              latitude,
              longitude
          });
        }
        handleUpdateLocation(latitude, longitude).then(() => {
          fetchNearbyUsers(latitude, longitude);
        });
        lastUpdateRef.current = now;
      }
    }, (err) => console.error("Tracking Error:", err), {
      enableHighAccuracy: true,
      maximumAge: 5000,
      timeout: 10000
    });
  };

  const stopTracking = () => {
    if (watchIdRef.current !== null) {
      const currentSocket = getSocket();
      if (currentSocket) {
        currentSocket.emit("stop-location-tracking", loggedInUser?._id);
      }
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }
  };

  useEffect(() => {
    if (loggedInUser?._id && !getSocket()) {
      connectSocket(loggedInUser._id);
    }
    const currentSocket = getSocket();
    if (currentSocket) {
      currentSocket.on("user-location-updated", (data) => {
        dispatch(updateUserLocation(data));
      });
    }
    if (loggedInUser?._id) {
      startTracking();
    }
    return () => {
      stopTracking();
      const activeSocket = getSocket();
      if (activeSocket) {
        activeSocket.off("user-location-updated");
      }
    };
  }, [loggedInUser?._id])

  return (
    <div className='flex flex-col md:flex-row h-screen bg-neutral-950 overflow-hidden'>
      {/* Mobile Topbar */}
      <Topbar onNotifClick={toggleNotif} />

      {/* Desktop Sidebar */}
      <Sidebar 
        onSearchClick={toggleSearch} 
        onNotifClick={toggleNotif}
        isSearchOpen={isSearchOpen}
        isNotifOpen={isNotifOpen}
        startTracking={startTracking}
        stopTracking={stopTracking}
      />
      
      <main className='flex-1 md:ml-[72px] ml-0 text-white h-full overflow-hidden relative'>
        <Outlet />
      </main>

      {/* Mobile Bottombar */}
      <Bottombar onSearchClick={toggleSearch} />

      {/* Global Drawers */}
      <SearchDrawer isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <Notification isOpen={isNotifOpen} onClose={() => setIsNotifOpen(false)} />
    </div>
  )
}

export default MainLayout
