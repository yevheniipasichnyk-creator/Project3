<script setup lang="ts">
let currentScreen = 1;

function showScreen(num) {
    document.querySelectorAll('.screen').forEach(s => s.classList.add('hidden'));
    document.getElementById('screen' + num).classList.remove('hidden');
    currentScreen = num;
}

function nextScreen() {
    if (currentScreen < 5) {
        showScreen(currentScreen + 1);
    }
}

function goTo(num) {
    showScreen(num);
}
</script>

<template>
  
<div id="screen1" class="screen active flex flex-col items-center justify-center h-screen w-[375px] px-3 bg-[#ffdfdf]">
    
    <div class="w-full h-[250px]">
        <img src="../assets/img/p1.svg" alt = "img" class="w-full h-full object-cover">
    </div>

    <h3 class="text-[20px] text-white bg-[#FF5F5F] px-4 py-3 rounded-md mt-4">
        MEET NEW PEOPLE
    </h3>

    <p class="text-[#5A5A64] text-[10px] mb-8 mt-3">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua...
    </p>

    <div class="flex w-full max-w-[355px] justify-between">
        <button onclick="goTo(4)" class="py-2 px-6 bg-[#F5F5FF] text-[#32323C] rounded-lg">
            SKIP
        </button>

        <button onclick="nextScreen()" class="py-2 px-6 bg-[#FF5F5F] text-white rounded-lg hover:bg-white hover:text-[#FF5F5F] font-medium">
            NEXT
        </button>
    </div>
</div>

<div id="screen2" class="screen hidden flex flex-col items-center justify-center h-screen w-[375px] px-3 bg-[#ffdfdf]">
    
    <div class="w-full h-[250px]">
        <img src="../assets/img/.svg" alt = "img" class="w-full h-full object-cover">
    </div>

    <h3 class="text-[20px] text-white bg-[#FF5F5F] px-4 py-3 rounded-md mt-4">
        CHAT WITH EASE
    </h3>

    <p class="text-[#5A5A64] text-[10px] mb-8 mt-3">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore...
    </p>

    <div class="flex w-full max-w-[355px] justify-between">
        <button onclick="goTo(4)" class="py-2 px-6 bg-[#F5F5FF] text-[#32323C] rounded-lg">
            SKIP
        </button>

        <button onclick="nextScreen()" class="py-2 px-6 bg-[#FF5F5F] text-white rounded-lg hover:bg-white hover:text-[#FF5F5F] font-medium">
            NEXT
        </button>
    </div>
</div>

<div id="screen3" class="screen hidden flex flex-col items-center justify-center h-screen w-[375px] px-3 bg-[#ffdfdf]">
    
    <div class="w-full h-[250px]">
        <img src="../assets/img/p3.svg" alt = "img" class="w-full h-full object-cover">
    </div>

    <h3 class="text-[20px] text-white bg-[#FF5F5F] px-4 py-3 rounded-md mt-4">
        FIND YOUR MATCH
    </h3>

    <p class="text-[#5A5A64] text-[10px] mb-8 mt-3">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt...
    </p>

    <div class="flex w-full max-w-[355px] justify-between">
        <button onclick="goTo(4)" class="py-2 px-6 bg-[#F5F5FF] text-[#32323C] rounded-lg">
            SKIP
        </button>

        <button onclick="nextScreen()" class="py-2 px-6 bg-[#FF5F5F] text-white rounded-lg hover:bg-white hover:text-[#FF5F5F] font-medium">
            NEXT
        </button>
    </div>
</div>

<div id="screen4" class="screen hidden flex flex-col items-center justify-center h-screen w-[375px] px-3 text-white bg-[#FF5F5F]">

    <div class="w-[136px] h-[136px] flex items-center justify-center">
        <img src="../assets/img/Group 1.svg" alt = "img" class="w-full h-full">
    </div>

    <h3 class="font-[Lilita_One] text-[50px] mt-3">
        FATED
    </h3>

    <div class="w-full max-w-[320px] mt-4">
        <div class="flex justify-between mb-3">
            <button class="w-[130px] py-2 bg-white/20 text-white rounded-lg font-bold" onclick="goTo(5)">
                LOGIN
            </button>
            <button class="w-[130px] py-2 bg-white text-[#FF5F5F] rounded-lg font-bold" onclick="goTo(4)">
                REGISTER
            </button>
        </div>

        <input type="text" placeholder="user name" class="w-full mb-2 rounded-lg border border-gray-300 text-center py-2 text-[#32323C]">
        <input type="password" placeholder="password" class="w-full mb-2 rounded-lg border border-gray-300 text-center py-2 text-[#32323C]">
        <input type="email" placeholder="email" class="w-full mb-2 rounded-lg border border-gray-300 text-center py-2 text-[#32323C]">

        <button class="w-full py-2 bg-white text-[#FF5F5F] rounded-lg font-bold">
            REGISTER
        </button>

        <p class="mt-3">
            <button onclick="goTo(5)" class="text-white underline">
                Already have an account? Login
            </button>
        </p>
    </div>
</div>

<div id="screen5" class="screen hidden flex flex-col items-center justify-center h-screen w-[375px] px-3 text-white bg-[#FF5F5F]">

    <div class="w-[136px] h-[136px] flex items-center justify-center">
        <img src="../assets/img/Group 1.svg" alt = "img" class="w-full h-full">
    </div>

    <h3 class="font-[Lilita_One] text-[50px] mt-3">
        FATED
    </h3>

    <div class="w-full max-w-[320px] mt-4">
        <div class="flex justify-between mb-3">
            <button class="w-[130px] py-2 bg-white text-[#FF5F5F] rounded-lg font-bold" onclick="goTo(5)">
                LOGIN
            </button>
            <button class="w-[130px] py-2 bg-white/20 text-white rounded-lg font-bold" onclick="goTo(4)">
                REGISTER
            </button>
        </div>

        <input type="text" placeholder="user name" class="w-full mb-2 rounded-lg border border-gray-300 text-center py-2 text-[#32323C]">
        <input type="password" placeholder="password" class="w-full mb-2 rounded-lg border border-gray-300 text-center py-2 text-[#32323C]">

        <button class="w-full py-2 bg-white text-[#FF5F5F] rounded-lg font-bold">
            LOGIN
        </button>

        <p class="mt-3">
            <button onclick="goTo(4)" class="text-white underline">
                Don't have an account? Register
            </button>
        </p>
    </div>
</div>
</template>