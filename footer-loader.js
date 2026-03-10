const footerHTML = `
<footer class="bg-[#0f172a] text-white py-12 md:py-16 px-6 border-t border-white/5">
    <div class="max-w-7xl mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12 border-b border-white/5 pb-10">
            <div class="text-center md:text-left">
                <div class="flex items-center justify-center md:justify-start gap-3 mb-4">
                    <img src="https://drive.google.com/uc?id=1-cxHEtFgBIwkg49BQWi3qAEqJt2Nvius" class="h-8 brightness-200">
                    <h1 class="text-xl font-black italic uppercase tracking-tighter">YSP <span class="text-orange-500">PH</span></h1>
                </div>
                <p class="text-slate-400 text-[11px] leading-relaxed max-w-xs mx-auto md:mx-0">
                    Empowering youth to lead with character and solve social issues through service.
                </p>
            </div>
            <div class="flex justify-around md:justify-start md:gap-20 text-[10px] font-black uppercase tracking-widest text-slate-500">
                <div class="space-y-4">
                    <h4 class="text-orange-500">Navigation</h4>
                    <p><a href="index.html" class="hover:text-white">Home</a></p>
                    <p><a href="programs.html" class="hover:text-white">Programs</a></p>
                </div>
                <div class="space-y-4">
                    <h4 class="text-orange-500">Support</h4>
                    <p><a href="membership.html" class="hover:text-white">Membership</a></p>
                    <p><a href="volunteer.html" class="hover:text-white">Opportunities</a></p>
                </div>
            </div>
            <div class="text-center md:text-right">
                <h4 class="text-orange-500 font-black uppercase text-[10px] mb-4">Official Contact</h4>
                <p class="text-slate-400 text-[10px] font-black uppercase">ysp.philippines@gmail.com</p>
            </div>
        </div>
        <div class="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[8px] font-black uppercase tracking-[0.5em] text-slate-700">
            <p>© 2026 YSP Philippines</p>
            <p class="italic">Living for the sake of others</p>
        </div>
    </div>
</footer>
`;
document.getElementById('main-footer').innerHTML = footerHTML;