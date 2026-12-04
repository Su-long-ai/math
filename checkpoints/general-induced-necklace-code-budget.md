# Checkpoint: general induced-necklace true code budget

**Branch:** `research/main-general-induced-necklace-code-budget`  
**Date:** 2026-12-04  
**Main target:** prove or replace
[
mathcal I_ell(U)
ll M^{o(1)}n^3(U/n)^{2ell-2}
]
without replacing the true integer roots, full-support missing corners, common
translated rosters, or original scalar weights.

**Current verdict:** OPEN, but reduced to substantially narrower arithmetic
objects.  Do not restart from abstract induced-cycle counting.

## A. Inputs that are frozen and legal

Use the existing full-support induced-necklace reduction and, on the paid
short-(C_4) contradiction branch, the exact-length endpoint-private long
cycle extraction.

Every retained long cycle has:

- actual root anchors (a_i,b_iin A);
- actual endpoint-private complementary witness roots on every edge;
- all off-cycle cross marks missing from the full original (V);
- both common translated score rosters;
- the original hard scalar (t) and its (R_t)-weight.

## B. New proved reductions on this branch

### B1. Fixed-level natural-coordinate lift and raw-moment word

Commit `8d30886ccb08f904734152454a2f357446120b35`.

Every necklace edge is literally a four-root record

[
(a,b,v,u)
]

on the exact same fixed level (D=t), so the C02 natural-coordinate fibre
and rooted-turn theorem apply without surrogate roots.

The local turn code is a coboundary and must not be multiplied around the
cycle.

On the paid-(C_4) long branch, genuine witness labels give a finite-group
word whose anchor contributions cancel.  The witness stream has:

- first raw moment closed modulo the selected modulus;
- second raw moment closed modulo the selected modulus;
- cubic moment closed exactly over the integers.

### B2. Rooted proper-book trace

Commits
`e2f9c4d4b4bca51dcf010a480fdc947220d0c0fd` and
`10a2be49d75810e14b9a30b488b21c785a4368c1`.

For actual consecutive (X)-roots define (B_{a',a}) as the number of
proper marks (d) for which (d) and
(d-{P(a')-P(a)}) have four endpoint-private witness roots.

A canonical (X)-root roster plus one book mark per column determines the
whole normalized code, hence

[
mathcal I_ell^{m priv}(U)
le C_elloperatorname{tr}(B^ell).
]

Let (d=U/n) and

[
K_ell(U)=n^{3-ell}d^{2ell-2}.
]

The sector with

[
prod_i B_{a_{i+1},a_i}le K_ell(U)
]

already costs exactly the target scale.  The same is true from the
(Y)-shore.  Therefore an unresolved code may be assumed to satisfy both
cyclic high-book product inequalities.

The books are dominated by the **original** scalar weights:

[
B_{a',a}
le R_{P(a')-P(a)}.
]

Thus the residual has high cyclic products of actual (R)-weights on both
physical shore secant cycles.  No surrogate degree was introduced.

### B3. Every long turn is a two-book hollow corner

Commit `9f061bd6317f69b1abeb226bfc068ad0b6c3b598`.

For (ellge3), at the diagonal mark (c_i),

[
c_i, c_i-H_i, c_i-G_iin V,
qquad
c_i-H_i-G_i
otin V.
]

The same (c_i) lies in both actual rooted proper books attached to the
(X)- and (Y)-shore secants.  Consecutive centers obey the exact
transition

[
c_{i+1}=c_i-H_i+G_{i+1}.
]

The aggregate count of one hollow L is bounded only by the original energy,
so selecting one turn and stopping is circular.  A multi-turn saving is
necessary.

### B4. Scalar high-(R) clique reduction

Commit `ba4b38ca835a2656167c93cbd5aa4bb54d8c241f`.

Define the (2ell) cycle offsets

[
A_i=h_i-g_i,qquad B_i=h_{i+1}-g_i.
]

The ordered offset word determines both translated rosters:

[
h_{i+1}=h_i+B_i-A_i,qquad g_i=h_i-A_i.
]

For a fixed offset word (Q), let (Z(Q)) be the number of real induced
(z)-fibres.  Then for every distinct pair (q,q'in Q),

[
Z(Q)le R_{q-q'}.
]

Hence (Z(Q)ge K) forces all pairwise differences among the distinct
offset vertices into the scalar superlevel set

[
mathcal H_K={Delta:R_Deltage K}.
]

For (ell=2) this is exactly the six-scalar (K_4) phenomenon on the
current short-(C_4) branch.  The general successor is a weighted
high-(R) clique count carrying the two physical alternating rosters.

### B5. Exact high-fibre triangle ledger

Commit `e789b70e8a913c043536650a431b3a6257616eff`.

Put

[
C(u,v)=sum_dr(d)r(d-u)r(d-v).
]

If a (z)-fibre has size at least (K), then at every physical turn

[
C(H_i,G_i)ge K.
]

The exact weighted global ledger is

[
sum_{u,v}r(u)r(v)C(u,v)
=
sum_dr(d)R_d^2
le M^{o(1)}sum_dR_d^2.
]

Therefore a one-turn use of this identity is circular: it returns the
original scalar energy.  The required new estimate must use several
compatible turns sharing the same centers / rosters.

### B6. Variable-horizontal Lai--Wu interface

Commit `a3109b7c21d5b596c38fb26e500c337ad47c649d`.

At one rooted turn, the two actual witness chord points have exact cubic
vertical difference equal to the physical anchor chord, while their ordinary
and quadratic displacements have genuine defects (D_i,E_i).

Those defects have global raw-witness closure.  On the old identity-word
refinement they close modulo a legal small modulus.  This gives a
type-correct interface to the November 2026 Lai--Wu chord method, but the
published theorem does not itself give the needed variable-horizontal wheel
bound.

Do not project away the ordinary chord coordinate and then quote Lai--Wu.

### B7. Post-extraction fixed-word pigeonhole removes the small-group artefact

Commit `78fcc9d1e1f3bdfda9c77b803e7944fd4c84c4df`.

After the actual induced/private cycles have already been extracted, assign
any genuine edge label in any finite abelian group (mathcal B), size
(J).  Partition the **good cycles themselves** by their alternating word.
Some residue (w_t) contains

[
J^{-1}M^{-o(1)}d^{2k}
]

cycles.

There is no structural (Jle n^{delta/64}) restriction when an arbitrary
fixed residue (w_t), possibly depending on (t), is sufficient.

For the witness label

[
(u-v,u^2-v^2)pmod q
]

this leaves (q^{-2}M^{-o(1)}d^{2k}) cycles in one residue class.  If
(q>C_kM^2), the first and second alternating witness moments become fixed
**exact integers**.  This is quantitatively useful whenever the cycle
entropy can pay (q^2), for example (d^{2k}gg M^{4+eta}).

This does not by itself count the resulting exact-moment cycles.

### B8. Central-edge cancellation: useful 8-root terminal, but a coboundary

Commit `3b0e3942b71be89b425a54c66c9f7735ad02236b`.

At each hollow turn, cancel the central edge.  The two neighbouring
off-diagonal four-root records give an actual eight-root signed cubic
equality.  Fixing their ordinary/quadratic tag difference ((K_i,L_i))
puts the turn in an inhomogeneous (p=8) degree-((1,2,3)) moment fibre:

[
#{	ext{such eight-root records at fixed }(K_i,L_i)}
ll M^{o(1)}n^4.
]

However

[
(K_i,L_i)=Theta_i-Theta_{i-1}
]

for the two same-(t) off-edge raw tags, hence

[
sum_i(K_i,L_i)=0
]

is automatic telescoping.  It is not new holonomy.  A short-menu supplier
for one turn, or a genuine multi-turn operator estimate, is still needed.



### B9. Cyclic hole-derivative compression removes one full menu factor

Commit `de1e9c51088ee4e98fd3e0dc3c1b687cf9399653`.

For the genuine witness stream (R_j=P(v_j)-P(u_j)),
[
z=-R_0,qquad
H_i=R_{2i+1}-R_{2i},qquad
G_i=R_{2i-1}-R_{2i}.
]
The true missing score at turn (i) is
[
eta_i=R_{2i}-R_{2i-1}-R_{2i+1}
otin V,
]
and its cyclic derivative is
[
delta_i=eta_i-eta_{i+1}=H_{i+1}-G_i.
]
Because this is an exact cyclic derivative,
[
sum_idelta_i=0.
]

Hence one canonical actual (X)-root roster, one represented center (zin V),
and only the first (ell-1) derivative values determine the entire normalized
code.  If the successive exact derivative menus have sizes
(K_0,ldots,K_{ell-2}), then
[
mathcal I_{ell,mathrm{menus}}^{m priv}(U)
ll
M^{o(1)}n^{ell+2}prod_{i=0}^{ell-2}K_i.
]

For one global exact derivative set (mathcal D), define
[
Z_ell(mathcal D)
=
#{(delta_0,ldots,delta_{ell-1})inmathcal D^ell:
sum_idelta_i=0}.
]
Then
[
mathcal I_{ell,mathcal D}^{m priv}(U)
ll
M^{o(1)}n^{ell+2}Z_ell(mathcal D)
le
M^{o(1)}n^{ell+2}|mathcal D|^{ell-1}.
]

Writing (d=U/n), the whole compressed sector is therefore target-scale as
soon as
[
oxed{|mathcal D|le d^2/n=U^2/n^3.}
]
This threshold is independent of (ell).  The surviving broad derivative
branch must also be additively rich in the exact zero-sum pattern above; mere
support breadth is no longer the sharp residual.

Do not identify this score-level hole derivative with C02's raw ordinary
defect (h-h').




### B10. Exact derivative scalar-convolution ledger

Commit `ed699d3414307dd0fc7e0504d67f8765a4b294e9`.

Because
[
delta_i=H_{i+1}-G_i
]
is the difference of two genuine shore secants, fixing one exact
(delta_i) has at most
[
R_{delta_i}=sum_Hr(H)r(H-delta_i)
]
independent ordered root-pair realizations.  After forgetting only the
adjacent-root compatibility, one obtains the exact original-weight upper
[
mathcal I_{ell,mathcal D}^{m priv}(U)
le
n^2
sum_{substack{delta_iinmathcal D\sum_idelta_i=0}}
prod_iR_{delta_i}.
]

Combining this pointwise with the canonical (X)-roster encoding gives
[
mathcal I_{ell,mathcal D}^{m priv}(U)
le
n^2
sum_{substack{delta_iinmathcal D\sum_idelta_i=0}}
min!left(n^ell,prod_iR_{delta_i}ight).
]

If all physical compatibility is discarded, the unrestricted weighted
zero-sum sum is
[
(R^{*ell})(0)
=
int_{mathbb T}left|sum_{ain A}e(alpha P(a))ight|^{4ell},dalpha.
]
Thus a proof that simply sums the (R_{delta_i}) weights has collapsed the
problem to the too-large one-phase cubic moment.  The next saving must be a
**restricted convolution** estimate retaining high rooted-book products,
actual root-cycle compatibility, and the full-support holes.




### B11. Cross-anchor state compression removes the (n^ell) roster factor

Commit `c466f337902a1ebbb490a89c40e7fe62c70cda24`.

The missing corner itself has the stronger form
[
eta_i=t-s_i,qquad
s_i:=X_{i+1}-Y_{i-1}
=P(a_{i+1})-P(b_{i-1})
e0.
]
The original cross-pair preparation gives (s_i
e0), hence
(r(s_i)le M^{o(1)}).

Moreover
[
delta_i=eta_i-eta_{i+1}=s_{i+1}-s_i.
]
Thus one (s_0) and the exact derivative word determine every (s_i).
For fixed numerical (s_i)'s, the (ell) ordered root pairs
[
(a_{i+1},b_{i-1})
]
partition both complete root rosters and have only
[
prod_i r(s_i)le M^{o(1)}
]
possible lifts.

Therefore every fixed exact zero-sum derivative word supports only
[
M^{o(1)}n^4
]
normalized private codes: (n^2) for (s_0), subpower for both root rosters,
and (n^2) for the represented base center (z).

Consequently
[
mathcal I_{ell,mathcal D}^{m priv}(U)
ll
M^{o(1)}n^4 Z_ell(mathcal D)
le
M^{o(1)}n^4|mathcal D|^{ell-1}.
]
Writing (d=U/n), the exact derivative-menu sector is target-scale whenever
[
oxed{
|mathcal D|
le
d^2n^{-1/(ell-1)}.
}
]
This supersedes the weaker B9 support threshold for every (ellge3).

More precisely, if
[
p_0=0,qquad p_i=sum_{j<i}delta_j,
]
then the root-roster count for one derivative word is bounded by
[
sum_sprod_i r(s+p_i).
]
If two partial sums are distinct,
[
sum_sprod_i r(s+p_i)
ll
M^{o(1)}R_{p_i-p_j}.
]
Hence a large fixed derivative-word family forces high **original**
(R)-weight on differences of its partial sums.




### B12. Full ((1,2,3))-moment transition word has subpower fixed-word fibre

Commit `ef738288f8d7a9e18f4a1f5e6742000b91b6c095`.

For the actual complementary witness pair on cycle edge (j), retain the
complete true-root tag
[
Xi_j=(u_j-v_j, u_j^2-v_j^2, P(u_j)-P(v_j)).
]
Its cyclic transition label is
[
L_j:=Xi_{j+1}-Xi_jinmathbf Z^3,qquad sum_jL_j=0.
]
The cubic coordinate of (L_j) is a genuine physical shore secant:
[
[L_{2i}]_3=-H_i,qquad [L_{2i+1}]_3=G_{i+1}.
]

On the endpoint-private branch every adjacent four-root block is all-distinct.
For one fixed nonzero
[
L=(A,B,D),
]
the three signed moment equations of degrees (1,2,3) have only
(M^{o(1)}) true four-root solutions.  The usual identity
[
A^4+3B^2-4AC
=
12(u'-u)(u'-v')(v-u)(v-v')
e0
]
gives divisor-many cross-difference patterns, and the fixed quadratic/cubic
moment fixes the common translation.

Hence one exact complete transition word
[
(L_0,ldots,L_{2ell-1}),qquad sum_jL_j=0,
]
supports only
[
oxed{M^{o(1)}}
]
normalized private necklace codes.  Once one adjacent witness-pair transition
is lifted, every later (Xi_j) is forced by the word.

For exact adaptive menus (K_0,ldots,K_{2ell-2}),
[
mathcal I_{ell,mathrm{menus}}^{m priv}(U)
ll
M^{o(1)}prod_{j=0}^{2ell-2}K_j.
]
For one global exact label set (mathcal L), (|mathcal L|=K),
[
mathcal I_{ell,mathcal L}^{m priv}(U)
ll
M^{o(1)}
Z_{2ell}(mathcal L)
le
M^{o(1)}K^{2ell-1}.
]
Writing (d=U/n), this sector is target-scale whenever
[
oxed{
Kle n^{3/(2ell-1)}d^{(2ell-2)/(2ell-1)}.
}
]

The projection-order gain is equally important.  The first two labels already
recover, with only (M^{o(1)}) ambiguity,
[
X_0,X_1,quad Y_0,Y_1,quad d_0,d_1,d_2,
]
and therefore the original scalar
[
oxed{t=d_0+X_0-Y_0.}
]
So after two full labels the continuation is genuinely inside one original
hard (Gamma_t), with no guessed translate or target-selected prime.

This turns the long-necklace residual into a **startup-support problem**:
control the support of the first two full transition labels, or prove that a
super-target support forces a paid bounded-degree characteristic-zero
carrier.  After startup, all later transitions carry real physical
(t)-graph provenance.




### B13. Fixed-score transition curves are thin in the true raw plane

Commit `21d5132b8c8ba8218755fd128df6fc436ffac35f`.

For a rooted full transition
[
L=(A,B,D)=Xi'-Xi
]
the cubic coordinate (D) is the genuine nonzero physical shore secant
((-H) on an even turn, (G) on an odd turn).  Import the existing
fixed-score ordinary--square curve theorem before exposing the four transition
roots.  For every supplied bounded-degree curve
[
F_e(A,B)=0
]
depending on the already exposed physical anchor and exact (D(e)),
[
oxed{
#{	ext{actual private transition blocks over }e:F_e(A,B)=0}
ll M^{o(1)}n.
}
]
A list of (J) supplied curves costs (M^{o(1)}Jn).

On a surviving high rooted book of size
[
gg M^{-o(1)}U/sqrt n,
]
a short (J)-curve list therefore cannot cover the book once
[
Ugg M^{o(1)}J,n^{3/2}.
]
Thus the high-(U) residual may be assumed curve-poor in the genuine
((Delta J,Delta Q)) plane at every retained physical shore secant.

This is only a local carrier cut; it does not by itself pay the translated
startup center.

### B14. One-center positive startup is normalization-sharp

Commit `ba8b57399c53036cd4420efc635aebaa9bf0d7fd`.

At one exact hard scalar (t), define the real right-center load
[
A_t(y)
=
sum_x r(t-P(x)+P(y))
]
with the same zero/role/private exclusions as the retained hard graph.
Then
[
sum_yA_t(y)=R_tasymp U,
]
so the positive two-edge wedge mass at one physical center obeys
[
oxed{
sum_yA_t(y)^2ge R_t^2/nasymp U^2/n=n d^2,
qquad d=U/n.
}
]
The floor is attained at the normalization level when the hard mass is
uniform over the (n) centers.

Equivalently, with the genuine signed-triple center function
[
T(C)=#{(x,u,v):P(x)+P(u)-P(v)=C},
]
one has (A_t(y)=T(t+P(y))) and therefore
[
sum_yT(t+P(y))^2ge R_t^2/n.
]

The desired long-necklace startup behaves as (d^2=U^2/n^2).  Hence any
positive strategy that conditions on only one shared physical center misses
the target by the exact factor (n), even before arithmetic losses.
Another one-center divisor theorem, centered sixth moment, positive
shared-center Schatten bound, or local curve theorem cannot remove this
factor.

Therefore every valid successor must couple at least two distinct physical
centers/turns before positivity: a true two-center (TT^*), a multi-turn
restricted convolution in the B12 full labels, represented-to-hole coupling,
or a multi-center exact carrier.




### B15. Two marks plus the true opposite roster pay every remaining column by one root

Commit `bf3ce15c17c9705cc7d0941e4a56fe7e552ff726`.

Fix the complete actual (X)-root roster.  For any two distinct columns
(p
e q),
[
g_q-g_p=(d_q-d_p)+(h_q-h_p)
       =P(b_q)-P(b_p)
e0.
]
Thus the two exact rooted-book marks (d_p,d_q) determine the ordered
physical pair ((b_q,b_p)) with only
[
r(g_q-g_p)le M^{o(1)}
]
ambiguity.  Once this opposite-roster base is fixed, each remaining actual
root (b_iin A) determines its mark uniquely:
[
d_i=d_p-(h_i-h_p)+P(b_i)-P(b_p).
]

Therefore, on one fixed (X)-roster,
[
#{	ext{private codes}}
ll
M^{o(1)}n^{ell-2}min_{p
e q}B_pB_q.
]
In particular, with
[
d=U/n,qquad
T_ell(U):=n^{5-2ell}d^{2ell-2},
]
the whole sector
[
min_{p
e q}B_pB_qle T_ell(U)
]
is already target-scale:
[
ll M^{o(1)}n^3d^{2ell-2}.
]

Hence every surviving code may be assumed to satisfy, on **both** physical
translated rosters,
[
oxed{B_pB_q>T_ell(U)quad	ext{for every }p
e q.}
]

At (Uasymp n^2), (T_ell(U)asymp n^3) for every (ellge3).
Thus every turn has (Bgg n^{1-o(1)}), and all but possibly the smallest
turn on each shore have (Bgg n^{3/2-o(1)}).

A concrete global interface is
[
mathcal I_ell^{m priv}(U)
ll
M^{o(1)}n^{2ell-5}
sum_aleft(sum_bB_{a,b}ight)^2,
]
but the one-center normalization no-go forbids treating this row-load square
as the missing terminal.  The live successor is genuinely three-turn /
multi-center: after two marks determine the opposite roster base, the next
high turn is no longer a free book choice.



### B16. Two-mark startup plus local-label propagation removes all later free-root factors

Commit `5dd0d02dd6d4432c41f31768f47667aba8faa98f`.

Fix three consecutive actual roots on one shore and two adjacent rooted-book
marks. The two marks determine the first opposite-shore root pair and the
original scalar with only (M^{o(1)}) ambiguity. After that, the genuine
local six-root triangle labels propagate the two true rosters alternately:
[
lambda_3ightsquigarrow b_2,quad
lambda_4ightsquigarrow a_3,quad
lambda_5ightsquigarrow b_3,quadldots
]
because a fixed source witness chord and one exact local label have
(M^{o(1)}) physical continuation fibre.

Hence, over fixed startup data, exact prefix menus (K_j) give
[
#{	ext{private codes}}
ll M^{o(1)}prod_{j=3}^{2ell-3}K_j.
]
After summing the two startup marks,
[
#{	ext{codes over fixed }(a_0,a_1,a_2)}
ll
M^{o(1)}
B_{a_1,a_0}B_{a_2,a_1}
prod_{j=3}^{2ell-3}K_j.
]

On an actual almost-regular carrier, once startup has recovered (t), every
next label menu is bounded by the physical row/column degree up to subpower
witness multiplicity. Thus if those degrees are (ll M^{o(1)}d),
(d=U/n), the target scale is already reached whenever
[
oxed{
B_{a_1,a_0}B_{a_2,a_1}le M^{o(1)}d^3.
}
]
By cyclic re-rooting, a surviving almost-regular counterfamily may therefore
be assumed to satisfy
[
B_{a_{i+1},a_i}B_{a_{i+2},a_{i+1}}
>
M^{-o(1)}d^3
]
for every adjacent pair on both translated rosters.

This is a replacement closure for the extracted long branch, not a claim
that the unrestricted full hard graph has maximum degree (d).


### B17. All long lengths reduce to one two-center startup bound

Commit `41b6e408000158edc79082bc10433de3838b847a`.

Let (mathfrak S_U) count the canonical true four-edge prefixes
[
X_0-Y_0-X_1-Y_1-X_2
]
on the original hard (R_tasymp U) carrier, retaining the two rooted
(X)-books, the true opposite secant, endpoint-private witnesses and the two
full-support missing cross cells.  By B16, on an almost-regular carrier of
degree scale (d=U/n),
[
mathcal I_{ell,mathrm{carrier}}^{m priv}(U)
ll
M^{o(1)}mathfrak S_U d^{2ell-5}.
]
Thus every fixed long length closes simultaneously from the single
length-independent estimate
[
oxed{mathfrak S_Ull M^{o(1)}n^3d^3.}
]
Pure almost-regular graph counting gives only
[
mathfrak S_Ull M^{o(1)}n^4d^3,
]
exactly one factor (n) too large.  Hence the remaining loss is already
present in the first two physical centers; no later root/label entropy is
responsible.

### B18. True-edge-score rainbow extraction removes the short-return branch

Commit `335eb0fdf9f65573f2831367ad48c0d67580334b`.

At fixed (t), the real edge mark
[
c(X,Y)=t-X+Y
]
is matching-like: fixing either endpoint and (c) determines the other
endpoint uniquely.  Therefore equal-mark conflict has Janzer local parameter
(1) and may be added to the existing endpoint-private conflict palette at
no exponent cost.

The exact-length long cycles can consequently be chosen with all (2k)
integer edge marks pairwise distinct.  If
[
D_j=d_{j+1}-d_j,qquad
p_r=sum_{a<r}D_a,
]
then every proper block has pairwise distinct partial sums (p_r).  Hence the
new main-integrator three-transition bridge has no partial-sum-collision lane
on this private carrier: broad support always yields a genuine original
high-(R) (K_4).

For the startup, writing
[
A=D_0=-H_0,quad B=D_1=G_1,quad C=D_2=-H_1,
]
the same full-ambient inducedness gives the stronger exact pattern
[
d_0+{0,A,A+B,A+B+C}subset V,
]
while
[
d_0+B,quad d_0+A+C
otin V.
]
Thus the long-branch (K_4) arrives with two inherited global holes, not as
an abstract support clique.

### B19. Latest main bridges now apply type-correctly to the rainbow carrier

Main commits
`bdd072140561ec3f37d69c5be426210e4a6a0401` and
`824b9c98de46d7e3b7e3cb74e0a77afa1da4d925` are compatible with B18.

For fixed cubic increment word, exact full-label support (K) forces the
partial cubic sums to form a high-(R) clique at level (M^{-o(1)}K).
On the present carrier all proper partial sums are distinct, so this
conclusion is unconditional.

Moreover, if (Kgg nM^{o(1)}), pairing canonical parallel chains produces
(K^{2-o(1)}) endpoint-disjoint four-record bundles on one common exact
nonzero level.  The inherited startup holes remain properties of each
constituent chain.  This yields the current strongest residual:
[
oxed{
	ext{two-center one-power gap}
+
	ext{high-}R K_4
+
	ext{two true holes}
+
	ext{common-level four-record carrier}.
}
]
No coherent nonprincipal lower is inferred from the positive pair count.


### B20. Parallel common-level carrier is pointwise raw-state dispersed

Commit \`ec3c7ae1a2274d15857865e43283f90094675b47\` (integrated to main as
\`06bd540f9b012bb174dcd0ff713c7e13b6eed361\`).

For a good ordered pair of parallel witness chains, every bundle position is
one true four-distinct-root record with exact raw state
\[
\Omega_j=(\Delta J_j,\Delta Q_j,\Delta),\qquad \Delta\ne0.
\]
A prescribed \(\Omega_j\) has only \(M^{o(1)}\) physical lifts by the exact
four-root moment identity.  Since one canonical chain was selected per
full-label word, a fixed physical chord pair at one position belongs to only
\(M^{o(1)}\) selected chain pairs.

Hence, if the fixed cubic word has support \(K\),
\[
\max_\Omega
\#\{(\mathcal C,\mathcal C'):\Omega_j=\Omega\}
\le M^{o(1)},
\]
and when \(K\gg n\),
\[
|\operatorname{supp}\Omega_j|\ge K^{2-o(1)}
\]
at every position.  The same holds for \((\Delta J,\Delta Q)\) inside one
fixed nonzero common level \(\Delta\).

So the \(K^2\) positive parallel-pair reservoir cannot be converted by a
pigeonhole into one polynomially heavy exact raw mode.  Any signed successor
must use the joint multi-position word / nonlinear B09 holonomy.

### B21. Top-dyad low three-transition support is already target-scale

Commit \`ba1efb636a78e2067b7ddde94184282620636ea3\`.

For the startup three-transition cubic word
\[
\mathbf D=(-H_0,G_1,-H_1),
\]
there are at most \(n^5\) numerical words, since it is determined by the
five actual shore roots \((a_0,a_1,a_2,b_0,b_1)\).  Let
\(K_U(\mathbf D)\) be the exact full-label support on the hard \(U\)-dyad.
Fixed full words have subpower physical fibre, so
\[
\mathfrak S_U\ll M^{o(1)}\sum_{\mathbf D}K_U(\mathbf D).
\]

Writing \(d=U/n\), the entire sector
\[
K_U(\mathbf D)\le K_*(d):=d^3/n^2
\]
costs at most
\[
M^{o(1)}n^5K_*(d)=M^{o(1)}n^3d^3,
\]
the exact startup target.

At the top dyad \(d\asymp n\), \(K_*(d)\asymp n\).  Thus every unclosed
top-dyad word automatically satisfies \(K\gg nM^{-o(1)}\), exactly the
threshold where the root-disjoint parallel-chain theorem applies.  The top
long branch therefore has no intermediate support range:
\[
\boxed{
\text{target-paid low support}
\quad\text{or}\quad
\text{high-}R\ K_4+\text{two holes}+\text{common-level }S_4\text{ ladder}.
}
\]

### B22. Lai--Wu controls the global square mass of rooted-book ordinary-defect slices

Commit \`be7f7f1870e45eb4d12619936ebfd5e1d8da439a\`.

For a rooted book mark with canonical proper witnesses
\[
d=P(u)-P(v),\qquad d-h=P(u')-P(v'),
\quad h=P(a')-P(a),
\]
put
\[
J_{a',a}(d)
=(a'-a)-\big((u-v)-(u'-v')\big)
\]
and
\[
c_{a',a}(J)
=\#\{d\in\mathcal B(a',a):J_{a',a}(d)=J\}.
\]

Two marks in the same rooted book with the same \(J\) give an eight-root
equality of both first and cubic moments.  The common nonzero cubic shore
difference \(h\) has only \(M^{o(1)}\) possible anchor lifts.  Therefore the
2026 Lai--Wu \(L^8\) theorem gives
\[
\boxed{
\sum_{a'\ne a}\sum_Jc_{a',a}(J)^2
\ll
M^{o(1)}
M^{1/2-1/47500+\varepsilon}n^4.
}
\]

At \(M=n^{2+o(1)}\), with \(\sigma=1/23750\),
\[
\sum_{a'\ne a,J}c_{a',a}(J)^2
\ll n^{5-\sigma+o(1)}.
\]

If a rooted book uses at most \(S\) exact ordinary-defect values, then
\[
\sum_{s_{a',a}\le S}B_{a',a}^2
\ll
S\,n^{5-\sigma+o(1)}.
\]
Inserted into B16, the compressed-defect long sector is target-scale whenever
\[
\boxed{
S\le d^3/n^{3-\sigma}.
}
\]
In particular, at \(d\asymp n\), all surviving high books may be required to
have ordinary-defect breadth
\[
s_{a',a}>n^{1/23750-o(1)}
\]
unless already paid by another sector.

This is a genuine horizontal-coordinate \(L^8\) use; it does not assert a
pointwise near-linear cap on one rooted book.

### B23. Latest signed placement: parallel chains form genuine S4 ladders, but nonlinear holonomy remains free

Main commit \`98738742eeb3601fadcf823ca262c1d98502983f\`.

A good parallel-chain pair makes every adjacent pair of columns a true
checkerboard \(S_4\) rectangle with eight distinct roots and exact side
levels
\[
D,\Delta,-D,-\Delta.
\]
Its complete linear \((J,Q,d)\) raw curl is identically zero, so additive
linear projectors add no new saving.  The literal B09 quotient holonomy is
not forced to one; an explicit true-root fixture realizes nontrivial
holonomy.

Thus the top residual is now a genuine two-center \(TT^*\) problem on the
physical ladder: exploit the nonlinear B09/Kummer holonomy, or force a paid
characteristic-zero carrier.  Do not replace this with a linear raw-moment
projector.


### B24. Adjacent ordinary-defect support products are paid below a two-turn Lai--Wu threshold

Commit \`5e75aa92fe5a396f9d94309e9fc4f2e7eb27af0e\`.

For a rooted pair \(e\), let
\[
E_e=\sum_Jc_e(J)^2,\qquad
s_e=|\operatorname{supp}c_e|.
\]
Then \(B_e^2\le s_eE_e\), while B22 gives
\[
\sum_eE_e\ll n^{5-\sigma+o(1)},
\qquad \sigma=1/23750,
\]
at \(M=n^{2+o(1)}\).

For two adjacent physical rooted pairs \(e=(a_1,a_0)\) and
\(f=(a_2,a_1)\), the sector \(s_es_f\le S_2\) obeys
\[
\sum B_eB_f
\ll
\sqrt{S_2}\,n^{6-\sigma+o(1)}
\]
after summing the shared actual root \(a_1\).  Propagating the remaining
local labels at the physical degree scale \(d=U/n\) gives
\[
\mathcal I_{\ell,\mathrm{adj\text{-}ord}\le S_2}^{\rm priv}(U)
\ll
\sqrt{S_2}\,n^{6-\sigma+o(1)}d^{2\ell-5}.
\]
Hence this whole two-turn sector is target-scale whenever
\[
\boxed{
S_2\le d^6/n^{6-2\sigma-o(1)}.
}
\]

At the top dyad, every surviving code may therefore be required to satisfy
\[
\boxed{
s_i s_{i+1}>n^{2\sigma-o(1)}
}
\]
for every adjacent pair on both true translated rosters.  In particular the
geometric mean of the ordinary-defect supports on either roster exceeds
\(n^{\sigma-o(1)}\).

The live residual is now jointly high in rooted-book size and jointly broad
in the genuine horizontal defect at every adjacent turn; a one-turn
fixed-column estimate cannot describe it.


### B25. Fixed-score curve thinness forces strong pointwise ordinary-defect breadth

Commit \`7720c68eba8899a690b358aa09aaf709e7b11242\`.

For one rooted book over the physical shore pair \(e=(a',a)\), the rooted
ordinary defect is
\[
J_e(d)
=(a'-a)-\big((u-v)-(u'-v')\big).
\]
Orienting the corresponding full witness transition gives
\[
L=(A,B,D),\qquad D=-\{P(a')-P(a)\},
\]
and
\[
J_e(d)=(a'-a)+A.
\]
Thus fixing \(J_e\) is exactly one affine line \(A=\mathrm{const}\) in the
true fixed-score transition plane.

Main's fixed-score transition-curve theorem therefore gives the pointwise
slice cap
\[
\boxed{
c_e(J)\ll M^{o(1)}n.
}
\]
Consequently
\[
s_e:=|\operatorname{supp}c_e|
\ge M^{-o(1)}B_e/n.
\]

Combining with B16's adjacent high-book condition
\[
B_iB_{i+1}>M^{-o(1)}d^3
\]
yields, on every surviving adjacent pair on both rosters,
\[
\boxed{
s_i s_{i+1}>
M^{-o(1)}d^3/n^2.
}
\]

At the top dyad \(d\asymp n\),
\[
\boxed{s_i s_{i+1}>n^{1-o(1)}}.
\]
Hence the geometric mean of the ordinary-defect supports around either
physical roster exceeds \(n^{1/2-o(1)}\).  This pointwise breadth is much
stronger than the bare fixed-power breadth obtained from Lai--Wu alone;
B22/B24 remain useful as collision-energy controls inside these broad
supports.


### B26. Two genuine startup holes do not force nonprincipal B09 ladder holonomy

Commits
\`e783f31c0de4c7c7bf25250c8218a68a3f508c8e\` and
\`bdb6cd667db59c7e79dfcbb9c208771ffcf675d4\`.

A finite exact cubic fixture for
\[
P(x)=x^3+2x,\qquad
A=\{-15,\ldots,-1,1,\ldots,15\}
\]
has two mutually root-disjoint parallel four-chord witness chains with the
same rainbow cubic increment word
\[
(-300,-735,-456),
\]
the same genuine translated shore rosters, and two full-support missing cross
scores on **each** startup.

All five shore roots and all sixteen witness roots are pairwise distinct.
Nevertheless, on the first checkerboard ladder cell at the clean prime
\[
p=661,
\]
the literal physical B09 holonomy is exactly
\[
\boxed{\mathcal H_{\rm B09}=1}.
\]

Therefore the tempting pointwise shortcut
\[
\text{startup holes}\Longrightarrow
\text{nonprincipal B09 ladder mode}
\]
is false even with the real integer roots and translated rosters retained.

The surviving signed target is aggregate: prove a counting/energy deficit for
principal-holonomy ladders under the broad-\(J\), original-weight and
multi-cell constraints, or show that a power-large principal population
forces an already-paid characteristic-zero carrier.  Do not discard the
principal mode pointwise merely because the two holes are present.


### B27. Parallel three-transition pairs are six-direction induced hard-hard rectangles

Commit `88830833e4fe238e7107fdd42b97ad996df9577a`.

For one rainbow cubic word ((A,B,C)), put
[
P={0,A,A+B,A+B+C}.
]
Two parallel canonical chains with initial-score displacement (Delta)
give represented translates
[
d+P,qquad d+Delta+Psubset V,
]
while the inherited induced startup holes give
[
d+{B,A+C},qquad
d+Delta+{B,A+C}subset V^c.
]

If (Pi(Delta)) is the ordered pair multiplicity, then
[
Pi(Delta)le mathcal R_{m dom}(A,B,C;Delta),
]
and for every
[
Din{A,B,C,A+B,B+C,A+B+C},
]
[
oxed{
Pi(Delta)le M^{o(1)}mathcal R(D,Delta).
}
]
Thus one long parallel pair lies simultaneously in six copies of the
short-branch hard-hard rectangle kernel while retaining four genuine
full-support holes.  Also
[
R_Deltage M^{-o(1)}Pi(Delta),
]
so every popular parallel displacement is itself an original popular scalar.

### B28. Alternating B09 ladder holonomy factorizes into two one-chain invariants

Commit `d29771f931539fe32ea4b6767a6286a991f8889a`.

For the gauge-free antisymmetric kernel
[
arphi(c,d)=d(c)	heta(c,d),
]
let two closed parallel chains be
[
mathcal C=(e_j),qquad mathcal C'=(e'_j),
]
of even length.  The local ladder holonomy is
[
mathcal H_j
=
rac{
arphi(e_j,e_{j+1})
arphi(e'_j,e'_{j+1})
}{
arphi(e_j,e'_j)
arphi(e_{j+1},e'_{j+1})
}.
]
Taking the alternating product cancels every cross-chain factor:
[
oxed{
prod_jmathcal H_j^{(-1)^j}
=
mathfrak h(mathcal C)mathfrak h(mathcal C'),
}
]
where
[
mathfrak h(mathcal C)
=
prod_jarphi(e_j,e_{j+1})^{(-1)^j}.
]

Hence the alternating global principal selector is exactly
[
mathfrak h(mathcal C')
=
mathfrak h(mathcal C)^{-1}.
]
With the original nonnegative chain weights this has an exact
multiplicative-Fourier expansion before Cauchy.  The character
(chi(mathfrak h)) is the literal closed-word B09 character up to a
diagonal physical-score gauge.  Orthogonality alone remains
shared-projector sharp; the six-direction/hole masks must be used in the
two-port contraction.

### B29. Two-reference all-cell principal neighbours reduce to a cyclic rank-one escape

Commit `9e0ac04c39939e76191c19f50dc6121a450ebcfa`.

Fix two reference canonical closed chains with the same cubic increment word
on the bank-first root-injective prime carrier.  A third chain which is
B09-principal to both references in every ladder cell has only
[
O(nM^{o(1)})
]
possibilities as soon as one cell is on the generic corrected-codegree
branch, because one local transition has (O(n)) common choices and a fixed
local transition supports only (M^{o(1)}) canonical chains.

Therefore every larger all-cell common-principal family must lie in the
dimension-two modular rank-one escape at **every** position:
[
oxed{
U_j(c_j)V_j(c_{j+1})=kappa_jpmod p.
}
]
Multiplying around the closed chain gives the vertex-local cyclic law
[
oxed{
prod_j W_j(c_j)=prod_jkappa_j,
qquad
W_j(c)=U_j(c)V_{j-1}(c),
}
]
while all chord scores retain one common exact translation
[
d(c_j)=s+p_j.
]
The alternating B09 invariant also factorizes vertex-locally on this escape.

### B30. Fixed-score B09 ratio fibres are bounded; only a cyclic integrable component can escape

Commit `d73305604965ed54b44646ad1c2f3f0d17667d5a`.

For a chord with gap/center coordinates
[
j=x-y,qquad s=(x+y)/2,
]
[
d(c)=rac j4(j^2+4kappa+12s^2).
]
For two distinct clean reference chords define
[
U(c)=rac{arphi(c_1,c)}{arphi(c_2,c)}.
]

After clearing the standard B09 denominators, the Jacobian of
[
cmapsto(d(c),U(c))
]
is not identically zero on the bank-first one-sign carrier.  At candidate
center (t=0), its cleared numerator has leading coefficients
[
-8j_1j_2(s_1-s_2)k^{14}
]
when (s_1
e s_2), and
[
8j_1j_2s(j_1-j_2)k^{13}
]
when (s_1=s_2=s
e0).  The only center-zero residual factor is
[
4kappa+j_1^2+j_1j_2+j_2^2,
]
which is exactly the equal-score condition for two distinct center-zero
chords and is absent on the one-sign carrier.

Therefore
[
(	ext{score},U)
]
and likewise ((	ext{score},V)) are generically finite of bounded degree.
Only (O(1)) score residues per reference pair can support a
positive-dimensional fibre; those exceptional score rows already give only
(O(nM^{o(1)})) canonical chains.

Outside them, each local rank-one escape has bounded continuation once the
score row is retained.  Closing the whole cycle therefore gives
[
oxed{
O(nM^{o(1)})
}
]
all-cell two-reference common-principal chains unless the composed
correspondence has a genuine **two-dimensional cyclic integrable modular
fixed component**.  That component also lies in one fixed alternating
holonomy class.

### B31. Cyclic integrability has a prefix-visible low-height selector

Commit `0f6a0983255313eb23d0b45d081284887d1d1f4d`.

The cyclic integrable condition is a fibre-dimension/rank-drop condition in
a fixed bounded-degree universal polynomial family obtained by clearing the
literal B09 denominators and retaining the exact score-transport equations.

Effective elimination therefore supplies a fixed finite list
[
E_1,ldots,E_J
]
of bounded-degree integer polynomials in the two already exposed reference
chains such that cyclic integrability modulo a sufficiently good native
prime forces
[
E_
u(mathbf r)equiv0pmod p
qquadorall
u.
]

For actual integer reference roots,
[
|E_
u(mathbf r)|le M^{O(1)}.
]
Hence either all selectors vanish in characteristic zero, producing a
bounded-degree exact cyclic-integrable carrier, or
[
oxed{
pmidmathcal E(mathcal C^{(1)},mathcal C^{(2)}),
qquad
0<|mathcal E|le M^{O(1)},
}
]
for a prefix-visible selector independent of the unread third chain.

**Guardrail.**  This attached-prime statement is not yet a saving by itself:
the bank-first native prime already satisfies (pmid t), and each fixed
nonzero hard scalar has only bounded/subpower many eligible root-scale prime
divisors.  To pay the modular-only branch one still needs either a selector
transverse to the native scalar condition, an independent native
measurement, or a weighted bank argument that uses more than mere divisor
multiplicity.


### B32. Fixed cubic words have subpower closed-prefix copy load

Commit `bfe625e4352c63c110bd023dd0109fbe5ee7359d`.

Fix one true even cubic increment word
[
mathbf D=(D_0,ldots,D_{2ell-1}),
qquad
D_j
e0,qquad
sum_jD_j=0,
]
and write
[
p_0=0,qquad p_j=sum_{a<j}D_a.
]
A true witness chain has exact scores
[
d(c_j)=s+p_j
]
for one common integer (s).

If one physical witness chord (c_j) is fixed, then (s) is fixed exactly.
Every other witness score row has at most
[
r(s+p_i)le M^{o(1)}
]
physical lifts.  The two translated shore rosters also have only
(M^{o(1)}) lifts because their complete nonzero secant streams are the
fixed cubic coordinates (D_j).  Hence one fixed physical chord, local
transition, or corresponding physical Gram state belongs to only
[
oxed{M^{o(1)}}
]
complete endpoint-private physical necklaces with the prescribed cubic
word.

Therefore the actual closed-prefix incidence map of main P0-C satisfies
[
oxed{
sup_e
sum_{piinPi_{mathbf D}(e)}
|a_{e,pi}|^2
le M^{o(1)},
qquad
|J_{mathbf D}|le M^{o(1)}.
}
]
The original reciprocal row normalization remains in the physical atom
[
omega_e=1/(n^2N_{g(e)}),
]
so no weight is copied or renormalized.

This is not the forbidden target-dependent attached-cycle choice: the whole
fixed-word chain family is selected before a distinguished B09 edge,
character or graph-gap frequency is chosen.

Main's root-injective all-(delta) block-Schur theorem therefore composes
legally:
[
oxed{
|mathbb K_{m all-delta}J_{mathbf D}|
le M^{o(1)}n^{-1}.
}
]
All literal B09 phases, alternating one-chain holonomy, carries and
deterministic masks remain Hilbert contractions/unitaries.

Thus the **P0-C copy/trace gate is paid on every fixed cubic increment word**.
This is a replacement closure for the signed centered bank-first long branch;
it does not assert the standalone unrestricted positive combinatorial
inequality for arbitrary code families and must not be multiplied by a
second formal (1/p) projector gain.


### B33. Global edge-disjoint chain-primary packing removes the cross-word copy gate

Commit \`c50cd86165b267c67bd2996b492cb177c07395ee\`.

The fixed-word copy theorem B32 is not needed to localize weighted excess to
one cubic word.  The older row-weight-preserving cycle-carrier theorem already
gives, after one dyadic \(N_g\)-localization, a global family
\[
\mathscr P
\]
of pairwise **edge-disjoint** bounded physical cycles covering
\(M^{-o(1)}\) of the original row-normalized mass.  It also proves that the
endpoint-disjoint cross-row covariance on the covered set remains
\[
\boxed{
n^{-4}W^2(1-o(1))
}
\]
with the original \(1/(N_gN_h)\) product.

Freeze this packing before choosing any distinguished B09 edge, character or
graph-gap frequency, and canonically orient each selected cycle.  For every
physical position \(j\), the incidence
\[
J_j:\text{physical state}\to\text{selected cycle at position }j
\]
is then a partial isometry, because each physical edge belongs to at most one
cycle:
\[
\boxed{\|J_j\|\le1.}
\]

This is different from the forbidden attached-cycle proof order.  No cycle is
chosen after seeing a target and the other edge phases are never collapsed
into a target-dependent coefficient.  All physical cycle edges remain
separate operator factors.

Main's root-injective all-\(\delta\) block-Schur theorem therefore composes
globally:
\[
K^{\rm pack}_{ij}
=
J_iK_{\rm all-\delta}^{(i,j)}J_j^*,
\qquad
\boxed{
\|K^{\rm pack}_{ij}\|\ll n^{-1}.
}
\]
A bounded sum over positions, with all literal B09/graph-gap/carry
decorations retained as Hilbert contractions/unitaries, still has
\[
\boxed{
\|K^{\rm pack}_{\rm closed}\|
\le M^{o(1)}n^{-1}.
}
\]

The physical atom remains
\[
\omega_e=1/(n^2N_{g(e)})
\]
exactly once, so the packing/copy operation introduces no row
renormalization.  Because the weighted carrier theorem already preserves the
full cross-row covariance at exponent level, this supplies precisely the
single missing physical \(n^{-1}\) contraction identified in current main
P0-C.

Crucially, this is **word-free**: one global packing may contain all cubic
increment words, but edge orthogonality keeps the copy norm \(1\).  Hence no
factor equal to the \(n^5\) number of startup words and no word pigeonhole is
needed.

This is a signed replacement closure of the P0-C copy/trace gate.  It still
does not prove the standalone unrestricted positive code inequality
\[
I_\ell(U)\ll M^{o(1)}n^3(U/n)^{2\ell-2}.
\]


### B34. The global partial-isometry packing can be made from true induced private necklaces

Commit \`587f66944075fbdeba8b0c75e49c363ea8b1ca9a\`.

On the paid-short-\(C_4\) branch, dyadically localize the original reciprocal
row weights and run the private induced-cycle theorem **iteratively**.
After selecting one true private \(C_{2k}\), delete only its working edges.
The theorem may then be reapplied to the remaining working graph whenever it
is still above threshold because:

- ambient \((1-\epsilon,\tau)\)-sparsity belongs to the fixed full
  \(\Gamma_t\), not to the working edge set;
- deleting working edges cannot create a full-support arithmetic hole;
- prechosen witness / true-edge-mark / ordinary-defect conflict degrees only
  decrease;
- one may rerun the almost-regular decomposition after every deletion.

Since the stopping threshold is
\[
n^{1+1/k+o(1)}=o(n^{1+\delta-o(1)})
\]
for the fixed \(k>32/\delta\), the iteration covers
\[
m_0-o(m_0)
\]
edges of the retained dyadic block by pairwise edge-disjoint cycles.  Because
all edge weights in that block are within a factor two,
\[
\boxed{
\sum_{e\in E(\mathscr P_{\rm priv})}\frac1{N_{g(e)}}
\ge
M^{-o(1)}
\sum_{e\in E(G^{(0)})}\frac1{N_{g(e)}}.
}
\]

Every packed cycle remains:

- induced in the **full original** score graph;
- endpoint-private in actual integer witnesses;
- equipped with both true translated root rosters;
- full-support hollow at every off-cycle cross position;
- on the same bank-first root/score-injective carrier;
- weighted by the original \(1/N_g\).

Therefore the position incidence maps for this true private-necklace packing
are genuine partial isometries,
\[
\boxed{\|J_j\|\le1,}
\]
and the global cross-word chain-primary contraction
\[
\boxed{
\|K_{\rm closed}^{\rm priv}\|
\le M^{o(1)}n^{-1}
}
\]
retains **all** data required by the original general-necklace task.

Thus B33's signed replacement closure does not rely on dropping holes,
translated rosters, physical roots or original weights.

## C. Two current highest-value successors

### C1. High-(U): two-shore high-book / scalar-clique switching

Attack the residual where both shore book products are high.

Use simultaneously:

- every turn is a two-book hollow corner;
- every high (z)-fibre is a scalar high-(R) clique;
- the C4 branch now has exact three-level/four-star and six-scalar-clique
  machinery.

The desired statement is a weighted clique / multi-turn transition bound,
not a pointwise cap on one rooted book.

### C2. Lower/middle hard dyads: variable-horizontal private wheel

Keep actual chord coordinates until after several turns.

Use:

- the exact private wheel / high-fibre triangle ledger;
- post-extraction large-word pigeonhole if a fixed residue is enough;
- Lai--Wu only with the ordinary chord coordinate retained.

A power saving for the private cubic wheel, or a prefix-measurable
short-menu theorem for one true turn tag difference, would feed directly
into the existing fifth-scale terminals.

## D. Explicit no-go list

Do **not**:

1. multiply the C02 rooted-turn fibres around the cycle;
2. use the identity-word small-group restriction when an arbitrary residue
   class suffices;
3. treat a small modular residue as an exact moment without paying lift
   widths;
4. count one hollow L and claim progress after obtaining
   (sum R_t^2);
5. infer a pointwise near-linear rooted-book bound from Lai--Wu after
   summing out the horizontal chord coordinate;
6. use the telescoping eight-root tag differences as a new cycle equation;
7. replace the full-support holes by deletions in a working subgraph.

## E. Current branch head

The branch is intentionally independent of `main`.  All notes above are
durable there.  Continue from C1 or C2; do not restart the original
induced-cycle extraction.


### B35. Normalization correction: B33/B34 are geometric only, not a global cycle-moment closure

Main commit `b9466349b285600937c5234ea402cdbbc2f77766` audits the
edge-disjoint packing argument.

In one dyadic row block with (m) edges and (w_easymp G^{-1}),
the full weighted (2k)-cycle source has scale
[
mathcal M_{m full}
gtrsim
M^{-o(1)}left(rac{m}{Gn}ight)^{2k},
]
whereas any pairwise edge-disjoint cycle packing has at most
[
mathcal M_{m pack}ll_k mG^{-2k}.
]
Hence
[
oxed{
rac{mathcal M_{m pack}}{mathcal M_{m full}}
ll
M^{o(1)}rac{n^{2k}}{m^{2k-1}},
}
]
a fixed-power-small ratio on the fixed-power long branch.

Therefore B33/B34 remain correct about geometry, provenance and partial
isometries **on the selected packing**, but their claim of a global
word-free replacement closure is withdrawn.

B32 (fixed-word copy/Schur) is unaffected because it retains the complete
overlapping physical chain family.  The exact live cross-word gate is now:
construct a weighted fractional packing / overlapping trace / word
decomposition that keeps the multiplicative cycle moment while maintaining
subpower (ell^2) prefix load.
