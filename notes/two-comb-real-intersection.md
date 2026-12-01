# The exact common-period alternative for two thickened grids

This is about two **actual supplied peak packs**, not just two observed peak positions or amplitudes. Use the uniform translated-comb local restriction and the true chord-phase estimate proved in the companion note. Let P be fixed integral cubic on the injective part of A⊂[1,M], n=|A|. Put C(q,β,ell)=union_(a mod q) [β+a/q−ell/2,β+a/q+ell/2] on the unit circle. Centers β are arbitrary real, and widths can differ. Assume ell_i≤1/q_i for separate grid arcs (if a grid covers the circle, use the other one). Let B=C(q,β,ell_1)∩C(r,γ,ell_2), g=gcd(q,r), L=lcm(q,r).

**Exact decomposition.** The set B is a union of at most
     
    J≤ max(1, 1+floor(L(ell_1+ell_2)))
     
complete translated g-combs, using per-arc widths at most ell=min(ell_1,ell_2). More precisely their total nominal measure is the actual measure λ=|B|≤min(q ell_1,r ell_2), counting endpoints only once and with null intersections ignored. Indeed use integer lifts of the circular intervals. The difference of their centers must be in the interval \([\gamma-\beta-(\ell_1+\ell_2)/2,\,\gamma-\beta+(\ell_1+\ell_2)/2]\) inside the lifted subgroup \((1/L)\mathbb Z\). There are at most \(1+\lfloor L(\ell_1+\ell_2)\rfloor\) grid points in this **real** interval. For each such lifted difference the pairs of indices form one coset of the kernel of \((a,b)\mapsto a/q-b/r\bmod1\); the kernel has order \(g\) and translates both centers by the same \(j/g\), and the chosen lift pins the overlap component. Its length is constant across that family. This convention handles even nearly-full arcs that overlap in two pieces by counting their two different lifts. Up to null boundaries, no two families double-count: an ordinary interior point specifies a unique parent interval on the real universal cover in each grid.

In particular if L(ell_1+ell_2)<1 and B has positive measure, there is a **single common rational period 1/g** with precise total width g times that common overlap window. This exact period conclusion can fail when the narrowness threshold is lost.

For any actual dyadic level |S|≈V in B, the uniform comb bound gives
     
    ∫_(B ∩ {|S|≈V}) |S|⁸ ≪ M^η (J V⁵ + n V⁶ λ).

For arbitrary true bounded-weight chord phases H, (1) of the companion note likewise gives
     
    ∫_B |H|² ≪ M^η min(n², J n + n³ λ).

These hold even when each parent grid has too much nominal measure to pay either sector on its own. The estimate with the exact λ is useful in near-tangency regimes; the factor J is still needed in general. Non-vacuity here requires positive energy in B, not merely the two pack descriptions touching at one point.

**A genuine sharp warning on the gcd inference.** For pure cubes put A={d,2d,…,nd} with d odd, d≈10n, and D=d³. Thus M=nd≈n². The exact maximum n is attained at every j/D. Take q=D+2, r=2D+2, which have gcd 1 since D is odd, and let both normalized half-widths be w=n^(−2) and both centers zero. At α=0 and α=(D+1)/(2D), both qα and rα are within 1/D of an integer. The two phases are true maximal peaks of this same A and are a macroscopic real distance apart. In fact all j for which ||2j/D||≤w/2 give true near-maximal components of natural half-width ≫1/(D n³) inside the overlap: moving α by at most c/(D n³) changes each normalized angle by O(n^-3) and each cubic phase by O(c). Hence one cannot infer a single gcd-comb of the tiny physical width min(w/q,w/r) merely from both grids having many genuine high common points. Their genuine root dilation supplies the quite different period 1/D, which in this example already pays the eighth moment. This construction does not obstruct a new theorem extracting a different common good period from joint density or the true root set.

**Why a pair of unspecified peaks is too little information.** Set T=M³ at critical n≈√M. For any θ, Dirichlet gives q≤T/n²≈n⁴ with ||qθ||≲n²/T≈n^-4. For J≲T/n⁴≈n², the J natural-scale intervals (width O(1/T)) on any already given real orbit β+jθ lie in a comb of measure O(n^-2), since its translated windows need total nominal width O(q/T + J||qθ||). Thus a common short paid period for just two frequencies, with no longer pack guaranteed, comes free even when neither is a peak. A true excess E≥n^(5+δ) spread at level V≤n requires ≳T E/V⁸≥n^(3+δ) natural-width intervals even in the most favourable V≈n range, much more than the automatic number. This identifies what an inverse packing theorem would have to force, not a solution of confinement.
