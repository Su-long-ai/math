# A05 — heavy scalar excess forces large endpoint-disjoint matchings

**Status.** This is a rigorous bridge from the A05 shared-endpoint bound to the current heavy first-prime residual.  It proves that the live counterexample branch necessarily contains polynomially large same-level endpoint-disjoint matchings.  The unrestricted scalar eighth remains open.

Let (mathcal R_t) be any marked subfamily of genuine four-distinct records at exact scalar level (t), let
[
m_t=|mathcal R_t|,
]
and let (
u_t) be the matching number of the four-uniform physical-endpoint hypergraph (mathcal R_t).

The previous A05 theorem gives, uniformly for every marked subfamily,
[
S_{m sh}:=
#{(r,r'):t(r)=t(r'), V(r)cap V(r')
earnothing}
ll_{P,eta}M^eta n^5. 	ag{1}
]

## 1. Matching-weighted energy inequality

For every nonempty level (t),
[
oxed{rac{m_t^2}{
u_t}ll S_{{m sh},t}} 	ag{2}
]
up to an absolute constant.  Consequently
[
oxed{sum_trac{m_t^2}{
u_t}ll_{P,eta}M^eta n^5.} 	ag{3}
]

### Proof

Take a maximal matching of size (
u_t).  Its endpoint union (X_t) is a vertex cover and
[
|X_t|le4
u_t.
]
Assign each record of (mathcal R_t) to one chosen endpoint in its intersection with (X_t).  If (d_x) is the number assigned to (x), then
[
sum_{xin X_t}d_x=m_t.
]
Every ordered pair of records assigned to the same (x) shares a physical endpoint.  Hence by Cauchy,
[
S_{{m sh},t}
gesum_{xin X_t}d_x^2
gerac{m_t^2}{|X_t|}
gerac{m_t^2}{4
u_t}.
]
Summing and using (1) proves (3).

This is the exact dual statement to the earlier matching-selector theorem: small matching number makes one level spectrally harmless, while a global super-fifth residual can only survive on levels with large matching number.

## 2. Quantitative trimming lemma

Fix thresholds (L,Kge1).  On levels with
[
m_tge L,qquad 
u_tle K,
]
one has
[
rac{m_t^2}{
u_t}gerac{L}{K}m_t.
]
Therefore
[
oxed{
sum_{substack{m_tge L\ 
u_tle K}}m_t
ll_{P,eta}
M^etarac{K n^5}{L}.
} 	ag{4}
]

Thus a marked heavy family can be trimmed to large matching number whenever its total mass dominates the right side.

## 3. Apply to the genuine fixed-ratio heavy branch

The existing fixed-ratio heavy-mass inverse and heavy-level trimming give a marked family of total mass
[
H_{m mark}=n^{4-o(1)}
]
supported on retained scalar levels with marked multiplicity
[
m_tge
L_{m mark}=n^{1+delta/2-o(1)}. 	ag{5}
]

Take any fixed (arepsilon>0), choose the harmless divisor exponent much smaller, and set
[
K=n^{delta/2-arepsilon}. 	ag{6}
]
Then (4) gives total marked mass on levels with (
u_tle K)
[
ll
n^{4-arepsilon+o(1)}
=o(n^4). 	ag{7}
]
Hence after deleting a power-small fraction of the marked records, every surviving level satisfies
[
oxed{
u_tge n^{delta/2-arepsilon}.} 	ag{8}
]

So the genuine high branch is not merely broad in (h,q,R).  It contains, level by level after trimming, a polynomial-size family of **pairwise endpoint-disjoint four-root records**.

By the fixed-resultant fibre theorem,
[
m(t,R)ll M^eta,
]
so every such matching realizes
[
n^{delta/2-arepsilon-o(1)}
]
distinct nonzero resultants after the already-paid (R=0) sector is removed.

## 4. Same-first-prime energy version

A01/A02's latest colored transfer gives, at fixed ratio,
[
sum_{p,t}m_{p,t}^2
=
n^{5+delta/2-o(1)} 	ag{9}
]
on the retained same-level, same-first-prime collision pool.

Give each marked record one actual first-prime color (or use the bounded divisor multiplicity of the first-prime scale).  Let (
u_{p,t}) be the matching number inside that color/level class.  The same proof gives
[
sum_{p,t}rac{m_{p,t}^2}{
u_{p,t}}
ll M^eta n^5. 	ag{10}
]
Therefore for
[
K=n^{delta/2-arepsilon},
]
the part of the colored collision energy carried by (
u_{p,t}le K) is
[
sum_{
u_{p,t}le K}m_{p,t}^2
le
Ksum_{p,t}rac{m_{p,t}^2}{
u_{p,t}}
le n^{5+delta/2-arepsilon+o(1)}, 	ag{11}
]
which is negligible relative to (9).

Hence the super-fifth **same-prime same-level collision energy itself** may be restricted to color/level classes with
[
oxed{
u_{p,t}ge n^{delta/2-arepsilon}.} 	ag{12}
]

This is stronger than merely knowing many generic records or many first-prime rows: each retained color/level cell contains a polynomially large endpoint-disjoint matching.

## 5. Impact on A05 and the shared frontier

This closes A05's previous matching-existence question.

A05 should no longer ask whether the residual can support a polynomial same-level matching: **it must.**

The live object is now:

* one exact nonzero scalar level (t);
* one actual first prime (pmid t) on the colored version;
* at least (n^{delta/2-o(1)}) pairwise endpoint-disjoint genuine four-root records;
* the existing generic secant / nonzero determinant cuts;
* almost-injective ((t,j,j')) and divisor-thin ((t,R)) fibres;
* broad ordinary-defect/resultant support inherited from the heavy branch.

This removes rooted stars, private-root overlap, and matching scarcity simultaneously.

The next highest-value question is arithmetic: can such a **monochromatic endpoint-disjoint matching** also satisfy the required broad (h_-) support and all A01/A02/A03 separation cuts at polynomial size?  A08's current examples establish linear active-row sharpness or generic local families, but not this full dispersed matching package.

That is now the exact A05/A08 interface.
