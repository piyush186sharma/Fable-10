
import React, { useEffect } from 'react';
import {
    signInWithPopup,
    onAuthStateChanged
} from 'firebase/auth';

import { auth, googleProvider } from '../../utils/firebase';
import api from '../../utils/axios';
import { FcGoogle } from "react-icons/fc";

import { useDispatch, useSelector } from 'react-redux';
import { setUserdata } from '../redux/userSlice';

import SideBar from '../components/SideBar';
import ChatArea from '../components/ChatArea';
import Artifact from '../components/Artifact';

function Home() {
    const { userData } = useSelector(state => state.user);
    const dispatch = useDispatch();

    // Send Firebase token to backend
    const handleLogin = async (token) => {
        try {
            const { data } = await api.post(
                "/api/auth/login",
                { token },
                {
                    withCredentials:true
                }
            );

            dispatch(setUserdata(data));

            console.log("Backend login successful");
        } catch (error) {
            console.error(
                "Backend login error:",
                error.response?.data || error.message
            );
        }
    };

    // Google login using redirect
    const googleLogin = async () => {
    try {
        const result = await signInWithPopup(auth, googleProvider);

        console.log("Google login successful:", result.user.email);

        const token = await result.user.getIdToken();

        console.log("Firebase token generated");

        await handleLogin(token);

    } catch (error) {
        console.error("Google login error:", error.code, error.message);
    }
};

    // Complete login after returning from Google
useEffect(() => {
    const completeLogin = async () => {
        console.log("1. Checking Google redirect result...");

        try {
            const result = await getRedirectResult(auth);

            console.log("2. Redirect result:", result);

            if (!result) {
                console.log("No redirect result found!");
                console.log("Current Firebase user:", auth.currentUser);
                return;
            }

            console.log("3. Google authentication successful");

            const token = await result.user.getIdToken();

            console.log("4. Firebase token generated:", !!token);

            console.log("5. Calling backend login API...");

            await handleLogin(token);

            console.log("6. Backend login function completed");

        } catch (error) {
            console.error("Redirect authentication error:", error);
        }
    };

    completeLogin();
}, []);

    return (
        <div className='relative h-screen flex overflow-hidden bg-[#090909] text-white'>

            <div
                className='pointer-events-none absolute inset-0'
                aria-hidden='true'
            >
                <div className='absolute -left-28 top-1/4 h-[28rem] w-[28rem] rounded-full bg-red-700/[0.055] blur-[110px]' />

                <div className='absolute right-[12%] -top-32 h-[32rem] w-[32rem] rounded-full bg-orange-500/[0.06] blur-[130px]' />

                <div className='absolute inset-0 opacity-[0.035] [background-image:linear-gradient(rgba(255,255,255,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.5)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:linear-gradient(to_bottom,transparent,black_25%,black_75%,transparent)]' />
            </div>

            <div className='relative z-10 contents'>
                <SideBar />
                <ChatArea />
                <Artifact />
            </div>

            {!userData && (
                <div className='fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur'>

                    <div className='w-[340px] bg-[#111111]/95 backdrop-blur-xl border border-orange-500/20 rounded-3xl p-7 flex flex-col gap-5 shadow-[0_24px_80px_rgba(0,0,0,.55),0_0_40px_rgba(234,88,12,.08)]'>

                        <div className='flex flex-col gap-1'>
                            <h2 className='text-[17px] font-semibold text-slate-100 tracking-tight'>
                                Welcome to Fable 10.0
                            </h2>

                            <p className='text-[13px] text-slate-500'>
                                Please login to continue using the app.
                            </p>
                        </div>

                        <button
                            className='w-full flex items-center justify-center gap-3 py-[11px] rounded-xl text-sm font-medium text-black/90 bg-white hover:bg-gray-200 transition-all duration-150 cursor-pointer'
                            onClick={googleLogin}
                        >
                            <FcGoogle size={15} />
                            Continue With Google
                        </button>

                    </div>
                </div>
            )}

        </div>
    );
}

export default Home;
