# A05 — mass-preserving rainbow sunflower decomposition and center-tagged switch dispersion

**Status.** The unrestricted scalar eighth remains open.  This note strengthens the
canonical same-((p,t)) A05 obstruction: the root-reuse part is not merely one side
of a star-or-matching alternative.  Every superlinear canonical cell contains a
mass-preserving dyadic family of rooted rainbow sunflowers, and the exact switching
frequency is almost injective once the physical center is retained as a Hilbert
coordinate.

Let
[
mathcal E=mathcal R_{p_0,t_0},qquad
m=|mathcal E|=n^{1+gamma+o(1)},qquad gamma>0,
]
be the cleaned canonical same-first-prime, same-exact-level cell.  We work on the
usual injective physical tail and after the already-paid (O(M^eta n)=o(m))
one-record exceptional sectors.

## 1. A dyadic rooted decomposition carrying essentially all mass

Assign every record (rinmathcal E) to one of its four physical endpoints,
denoted (c(r)).  For a physical root (x), put
[
a_x=#{r:c(r)=x}.
]
Then
[
sum_x a_x=m.
]

Set
[
D_0=rac{m}{2n}.
]
The total mass assigned to centers with (a_x<D_0) is at most
[
nD_0=m/2.
]
Hence at least (m/2) records are assigned to centers with
[
a_xge D_0=n^{gamma-o(1)}.
]

Dyadically pigeonhole the values (a_x).  There is a scale
[
Din[D_0,M^eta n]
]
and a set of centers (H_D) such that
[
Dle a_x<2Dqquad(xin H_D)
]
and
[
sum_{xin H_D}a_xge rac{m}{O(log n)}=m^{1-o(1)}.
]
Writing (r=|H_D|),
[
oxed{rD=m^{1-o(1)}},qquad
oxed{Dge m/(2n)=n^{gamma-o(1)}}. 	ag{1}
]

Thus every superlinear cell has a canonical root-reuse scale.  In exponent
notation, if (D=n^{kappa+o(1)}), then
[
gammalekappale1,qquad
r=n^{1+gamma-kappa-o(1)}. 	ag{2}
]

## 2. Rooted-thin labels

For each (xin H_D), partition its assigned records by the role occupied by
(x), and keep a largest role class (mathcal E_x).  Then
[
|mathcal E_x|ge D/4.
]

Inside one fixed role the following conflict fibres are all (M^{o(1)}).

1. **Outside-root overlap.**  Fixing (x) and one further physical root leaves
   a binary cubic sum/difference equation, so the two-root codegree is
   (M^{o(1)}).

2. **Rooted A07 labels.**  A07 gives
   [
   d_{t_0,h}(x), d_{t_0,A}(x), d_{t_0,B}(x)ll M^eta.
   ]
   Fixed ((t_0,R)), fixed ((t_0,Omega)), fixed product (C), and fixed
   nonzero curved norm (N) have (M^{o(1)}) full-record fibres, hence also
   rooted fibres.  The (N=0) sector was already deleted at cost
   (O(M^eta n)).

3. **Incident exact gap.**  Once the center role is fixed, fixing the physical
   gap on the chord containing (x) determines its mate.  Exact (t_0) then
   leaves one binary cubic difference for the opposite chord.  Hence this
   rooted fibre is (M^{o(1)}).

4. **First-prime score row (g).**  On the cleaned first-prime support
   (P(A_{p_0})mod p_0) is injective.  Fixing (x), its role, and the row
   (g) therefore determines the mate of (x) modulo (p_0), hence uniquely
   in the actual selected root set.  Exact (t_0) again leaves a divisor-thin
   binary opposite chord.  Thus
   [
   d_{t_0,g}(x)ll M^eta. 	ag{3}
   ]

5. **Exact same-sign side score.**  Fixing
   (P(u_1)+P(u_4)) (or the inner side when the center occupies a negative
   role) has the A07 binary same-sign divisor bound, and the other side score
   differs by the fixed (t_0).  Hence this rooted fibre is (M^{o(1)}).

Greedily select petals in (mathcal E_x), forbidding outside-root reuse and
equality of any of the finitely many labels above.  Each chosen petal deletes
only (M^{o(1)}) candidates.  Therefore every center (xin H_D) contains a
rainbow sunflower
[
mathcal S_xsubsetmathcal E_x,qquad
oxed{|mathcal S_x|ge D,M^{-o(1)}}. 	ag{4}
]
Its petals share exactly the center (x), have pairwise disjoint outside
triples, and are simultaneously rainbow in
[
g,quad h,quad A,quad B,quad C,quad R,quadOmega,quad N,
]
together with the incident exact gap and the exact same-sign side score.

Because the assigned record classes are disjoint for different centers,
the sunflower record sets (mathcal S_x) are disjoint as sets of records.
Combining (1) and (4),
[
oxed{
sum_{xin H_D}|mathcal S_x|
ge m^{1-o(1)}.
} 	ag{5}
]
So this is a mass-preserving decomposition, not a sparse witness extraction.

## 3. Exact switching frequency inside one sunflower

Use the root-pair orientation from A01/A02.  For one record let
[
C_{mathbf Z}(r)=P(u_1)+P(u_4)
]
be the exact same-sign outer score (if the fixed center lies on the inner
side, exchange outer and inner; since (t_0) is fixed the switching
difference is unchanged up to sign).

Take two petals (r_i,r_jinmathcal S_x).  Because the same physical center
(x) is present in the same fixed role, the center cancels:
[
Delta_{m sw}(r_i,r_j)
=
C_{mathbf Z}(r_i)-C_{mathbf Z}(r_j)
=
pmigl(P(y_i)-P(y_j)igr), 	ag{6}
]
where (y_i,y_j) are the other same-sign roots paired with the center.

The outside triples are disjoint, so the (y_i) are pairwise distinct.
For a fixed nonzero exact switching frequency (	au), the binary cubic
difference theorem gives only
[
O(M^eta)
]
ordered pairs ((y_i,y_j)) with
[
P(y_i)-P(y_j)=pm	au.
]
Once (x,y_i) are fixed, the inner pair of (r_i) has prescribed exact
same-sign cubic sum
[
P(v_i)+P(w_i)=P(x)+P(y_i)-t_0,
]
and therefore has (M^{o(1)}) lifts; likewise for (r_j).
Consequently
[
oxed{
#{(r_i,r_j)inmathcal S_x^2:
i
e j, Delta_{m sw}=	au}
ll M^eta.
} 	ag{7}
]

Hence one (D)-petal sunflower realizes
[
oxed{
#operatorname{supp}Delta_{m sw}
gg M^{-eta}D^2.
} 	ag{8}
]
This is a genuinely quadratic exact-frequency dispersion statement.

## 4. Center-tagged near-Sidon code

Across all sunflowers, retain the physical center as part of the code:
[
(r_i,r_j)longmapsto
igl(x,Delta_{m sw}(r_i,r_j)igr).
]
By (7), every code value has (M^{o(1)}) fibre.  The number of ordered
within-sunflower petal pairs is
[
sum_{xin H_D}|mathcal S_x|^2
gg M^{-o(1)}rD^2
=
M^{-o(1)}mD.
]
Therefore
[
oxed{
#{(x,	au):
	au=Delta_{m sw}	ext{ for two petals of }mathcal S_x}
gg M^{-o(1)}mD.
} 	ag{9}
]
Using (Dge m/(2n)),
[
oxed{
#operatorname{supp}(x,	au)
gg M^{-o(1)}rac{m^2}{n}.
} 	ag{10}
]
If (m=n^{1+gamma+o(1)}), this is
[
n^{1+2gamma-o(1)}.
]

Thus the root-reuse obstruction is not concentrated on a short exact switch
menu.  It is simultaneously rich in reused physical centers and almost
Sidon in the exact switching frequency once the center is kept.

## 5. Weighted Bessel form

Let (c_rinmathbb C) be arbitrary coefficients on the selected sunflower
records and define
[
B_x(	au)
=
sum_{substack{r_i,r_jinmathcal S_x\
i
e j, Delta_{m sw}(r_i,r_j)=	au}}
c_{r_i}overline{c_{r_j}}.
]
Cauchy on each fibre and (7) give
[
|B_x(	au)|^2
ll M^eta
sum_{substack{r_i,r_jinmathcal S_x\
Delta_{m sw}=	au}}
|c_{r_i}|^2|c_{r_j}|^2.
]
Summing in (	au) and (x),
[
oxed{
sum_xsum_{	au
e0}|B_x(	au)|^2
ll
M^eta
sum_x
left(sum_{rinmathcal S_x}|c_r|^2ight)^2.
} 	ag{11}
]

This is the natural Hilbert-valued interface for A01: the center (x) can be
kept as an orthogonal coordinate while exact switching frequency remains
near-Sidon.  The still-open step is to exploit the genuine first-prime
character / determinant phase before summing the (	au)'s at the physical
point (eta=0).

## 6. Consequence for the A05 frontier

The former star-or-matching alternative is no longer the sharpest way to
describe the canonical cell.  Every superlinear cell admits a scale
[
D=n^{kappa+o(1)},qquad gammalekappale1,
]
with
[
n^{1+gamma-kappa-o(1)}
]
disjoint record-stars, each carrying
[
n^{kappa-o(1)}
]
rainbow petals, and collectively preserving (m^{1-o(1)}) records.

Moreover those stars generate (mD,M^{-o(1)}) center-tagged exact switching
frequencies and satisfy the weighted Bessel inequality (11).

The next useful theorem should therefore be a **center-Hilbert signed
first-prime inequality**.  A scalar positive estimate or another one-record
label cannot use the new information.
