# C02 checkpoint 01 — effective-support tail reduction for projected scalar fibers

**Issue:** #23  
**Branch:** `research/c02-projected-fiber-energy`  
**Status:** PROVED REDUCTION; scalar eighth remains open.

## 1. Exact projected-fiber notation

After the affine cubic normalization, write
[
R(s,u)=#{(x_1,x_2,x_3,x_4)in A^4:
          sum_i x_i=s, sum_i x_i^3=u}.
]
For the scalar projection (w=u+kappa s), put
[
q_w(s):=R(s,w-kappa s),qquad
F_w:=sum_s q_w(s),qquad
D_w:=sum_s q_w(s)^2.
]
Thus
[
E_8^{m scalar}=sum_w F_w^2,qquad
D:=sum_wD_w=sum_{s,u}R(s,u)^2,
]
and
[
E_8^{m proj,off}
 =sum_w(F_w^2-D_w).
]

For every occupied scalar fiber define its **effective transverse support**
[
m_{m eff}(w):=rac{F_w^2}{D_w}.
]
By Cauchy,
[
1le m_{m eff}(w)le |{s:q_w(s)>0}|.
]
Most importantly,
[
oxed{
E_8^{m proj,off}
 =sum_wigl(m_{m eff}(w)-1igr)D_w.
}
	ag{1}
]

This is an identity, not an estimate.

## 2. What Lai--Wu already pays

At the current critical scale (Masymp n^2), the imported 2D cubic restriction input gives
[
Dll n^{5-sigma+o(1)},
qquad
sigma=rac1{23750}.
	ag{2}
]

Let
[
K_0=n^sigma.
]
The contribution of fibers with (m_{m eff}(w)le K_0) is, by (1),
[
sum_{m_{m eff}le K_0}
 (m_{m eff}-1)D_w
le K_0D
ll n^{5+o(1)}.
	ag{3}
]

Hence **all low-effective-support projected fibers are already at target
scale**.  No pointwise sublinear fiber theorem is needed there.

## 3. Exact remaining tail lemma

For dyadic (Kge K_0), define
[
mathcal W_K
 ={w:Kle m_{m eff}(w)<2K},
qquad
D(K)=sum_{winmathcal W_K}D_w.
]
Since (s) is a sum of four physical roots,
[
m_{m eff}(w)le O(M)=n^{2+o(1)}
]
in the critical regime, so there are only (O(log n)) relevant dyadic
bins.

From (1),
[
E_8^{m proj,off}
le n^{5+o(1)}
   +2sum_{Kge K_0}^{m dyadic} K,D(K).
	ag{4}
]

Therefore the entire C02 target follows from the single aggregate statement
[
oxed{
D(K)ll rac{n^{5+o(1)}}K
quad
	ext{for every dyadic }Kge n^{1/23750}.
}
	ag{TAIL}
]

This is strictly weaker than bounding every fiber individually.  It asks
only that the 2D diagonal mass carried by fibers with large transverse
effective support decays like (K^{-1}).

The known B08 linear matching controls are compatible with (TAIL): a single
fiber may have (m_{m eff}asymp n) and (D_wasymp n), far below the
allowed aggregate budget (n^5/Kasymp n^4) at (Kasymp n).

## 4. Power-excess inverse consequence

Suppose, for some fixed (delta>0),
[
E_8^{m proj,off}ge n^{5+delta}.
]
After absorbing the (O(log n)) dyadic count, (3)--(4) imply that some
dyadic (K) satisfies
[
K D(K)ge n^{5+delta-o(1)}.
	ag{5}
]
But (D(K)le D), and (2) gives
[
Kge n^{sigma+delta-o(1)}.
	ag{6}
]

Thus a fixed-power scalar excess cannot be produced by fibers whose
effective number of distinct root-sum slices is merely
(n^{sigma+o(1)}).  It forces a genuinely broader projected fiber:
[
oxed{
m_{m eff}(w)gtrsim n^{1/23750+delta-o(1)}
}
]
on a dyadic class carrying the excessive contribution.

This is the useful inverse form of the reduction.

## 5. Uniform pointwise multiplicity of a 2D four-root label

There is a separate elementary bound that will be useful when attacking
(TAIL):
[
oxed{R(s,u)ll_arepsilon M^arepsilon n.}
	ag{7}
]

Indeed fix the fourth root (din A).  The remaining triple has prescribed
[
S=s-d,qquad V=u-d^3.
]
For a positive triple ((a,b,c)),
[
S^3-V=3(a+b)(a+c)(b+c)>0.
]
The right-hand side has only (M^{o(1)}) factorizations, and the three pair
sums recover (a,b,c).  Hence each (d) gives (M^{o(1)}) triples and
(7) follows.

Consequently
[
D_wle M^{o(1)}nF_w.
	ag{8}
]
This does **not** close (TAIL), but it prevents a bad fiber from hiding its
mass in one giant 2D label.

## 6. Effective support means genuinely many (s)-slices

Let (S_0) be any set of (s)-values carrying at least half of (F_w):
[
sum_{sin S_0}q_w(s)ge F_w/2.
]
Cauchy gives
[
F_w/2le |S_0|^{1/2}D_w^{1/2},
]
so
[
oxed{|S_0|ge m_{m eff}(w)/4.}
	ag{9}
]

Therefore a bad dyadic class from (5) cannot be explained by many formal
labels of negligible weight.  Every half-mass core of such a fiber uses at
least
[
n^{1/23750+delta-o(1)}
]
distinct physical root-sum slices.

This is exactly the regime where B01 phase/lift spread, B03 lift-pair
labels, or a projected-fiber cycle/codegree theorem can plausibly act.

## 7. Normalization / scope audit

This checkpoint is a **direct raw projected-energy route**.  It does not
identify the raw quantity with A05's row-normalized covariance.  Instead it
targets the stronger statement (E_8^{m proj,off}ll n^{5+o(1)})
before the A01/A05 row decomposition.  If (TAIL) is proved for the raw
(R(s,u)), the original scalar eighth is closed directly and the
(1/(N_gN_h)) row factors do not need to be discarded or altered: that
decomposition is simply bypassed by a stronger upstream estimate.

For any later use of A01/A05/B01/B03 labels to prove (TAIL), the original
row weights, exact first-prime colors, exact lifts/A02 code multiplicities,
finite pair/orientation multiplicity and endpoint-disjoint restriction must
be retained.  No such transfer is claimed here.

## 8. Successor

Attack (TAIL), not a false pointwise fiber bound.

The clean next target is a weighted codegree statement of the following
form: for (Kge n^sigma), the 2D diagonal mass of scalar fibers whose
half-mass core occupies (gg K) distinct (s)-slices is
[
ll n^{5+o(1)}/K.
]
A proof may use B03 rooted lift-pair multiplicity, B01 phase-or-lift spread,
or endpoint-disjoint cycle extraction.  A counterexample must produce a
**growing aggregate family** violating the (K^{-1}) tail, not merely one
linear matching fiber.
