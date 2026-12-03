# C06 checkpoint — edge-color scalarization is sharp, but a global character survives the shift extremizer

**Issue:** #27  
**Branch:** `research/c06-counterexample-stress`  
**Status:** PROVED stress theorem / route discriminator. The scalar eighth remains open.

This checkpoint stress-tests the newest C01/C04 successor after the fixed
((D,z,eta
e0)) natural-bucket fourth-trace estimate.

There are two distinct questions:

1. may the fixed-((z,eta)) graphs be scalarized or direct-summed after
   their individual estimates?;
2. does the *same multiplicative-character coordinate*, retained across all
   ((z,eta)), already prevent the endpoint-replication extremizer?

The answers are respectively **no** and **yes on the canonical translation
model**.

The first statement is a growing sharp counterexample.  The second is an
exact calculation showing why that counterexample does not refute a genuinely
global character-average argument.  Consequently the next integration audit
must track whether the character is a single global Hilbert coordinate across
the edge colors.  Treating each color with a fresh character copy and then
scalarizing is not safe.

---

## 1. Sharp abstract edge-color replication model

Let
[
X=mathbf F_p
]
and, for every nonzero shift (cinmathbf F_p^	imes), let
[
E_c={(x,x+c):xin X}.
]
Give every vertex weight
[
b_x=rac1p.
]
The weighted matrix of one color is
[
A_c(x,y)=rac1p,1_{{y=x+c}}.
]

Every (E_c) is a perfect matching.  In particular it is stronger than
(K_{2,13})-free: two distinct source vertices have no common target and the
same is true in reverse.

For every color,
[
|A_c|_{m op}=rac1p
]
and
[
oxed{|A_c|_{S_4}^4=p^{-3}.}
	ag{1}
]

Now forget the color before taking the norm.  Summing all shifts gives
[
A_{m scal}
=sum_{c
e0}A_c
=rac1p(mathbf 1mathbf 1^ast-I).
]
Hence
[
oxed{|A_{m scal}|_{m op}=rac{p-1}{p}=1-o(1).}
	ag{2}
]

Thus even though every color is a matching and every fixed-color fourth trace
is tiny,
[
sum_{c
e0}|A_c|_{S_4}^4asymp p^{-2},
]
scalarizing the colors can produce an operator of norm (1-o(1)).

Equivalently, the vertex-to-color copy map
[
f(x)longmapsto (f(x))_{c
e0}
]
has norm (asympsqrt p), on both analysis and synthesis sides.  This is the
same endpoint-replication loss as the C01 exact-(t), exact-(J), and
Mellin-edge audits.

Therefore:

[
oxed{
	ext{fixed-color }S_4/K_{2,t}	ext{ bounds do not imply lossless }
(z,eta)	ext{-aggregation.}
}
	ag{3}
]

No arithmetic input used only *inside one color* can repair (3).

---

## 2. Exact natural-coordinate edge equation also admits the shift model

The preceding example is not merely an arbitrary colored graph.  It embeds
exactly into the affine natural-coordinate edge equation from C04 checkpoint
20.

Fix (m,tinmathbf F_p) with
[
t
e0,qquad m^2
e t^2.
]
Attach to (sinmathbf F_p) the three natural coordinates
[
Sigma_s=s,qquad
Tau_s=t s,qquad
k_s=m s.
]
For the shift edge (s	o s+c), put
[
u=DeltaSigma=c,qquad
z_c=DeltaTau=t c,qquad
y=Delta k=m c
]
and define
[
eta_c=rac38(m^2-t^2)c.
]
Then, identically,
[
oxed{
y^2-z_c^2
=
rac{8eta_c}{3},u.
}
	ag{4}
]

For (c
e0), every edge is on the live
[
u
e0,quad z_c
e0,quad eta_c
e0
]
branch, and one fixed ((z_c,eta_c)) is exactly one translation matching.

Hence the exact quadratic natural-edge relation alone does not bound the
number of colors incident to one endpoint.

---

## 3. The fixed-level identity can also be imposed over (mathbf F_p)

The model can be sharpened further at the modular natural-coordinate level.

Assume
[
p>13,qquad -3	ext{ is a square in }mathbf F_p,
]
and choose
[
a^2=-3.
]
Set
[
Sigma_s=s,qquad
h_s=a s+1,qquad
Tau_s=s,qquad
k_s=-(1+a)s,
]
and
[
kappa=rac38-rac{3}{4a},
qquad
D=rac14left(1-rac3aight).
]
A direct coefficient comparison gives
[
oxed{
8D
=
-h_s^3-3h_sSigma_s^2
+6h_sTau_s+6k_sSigma_s+8kappa h_s
}
	ag{5}
]
for every (sinmathbf F_p).

Thus all model vertices lie on one fixed modular scalar level in exactly the
natural-coordinate identity used by C02/C04.

For these parameters (t=1), (m=-(1+a)), so the shift colors in (4) are
[
z_c=c,qquad
eta_c=rac38igl((1+a)^2-1igr)c.
]
For (p>13) the coefficient of (c) is nonzero, so every nonzero shift is a
live nonneutral color.

---

## 4. There are many genuine four-root realizations over (mathbf F_p)

For a natural quadruple
[
(Sigma,h,Tau,k)
]
the positive and negative same-sign pair sums and square sums are
[
S_+=rac{Sigma+h}{2},
qquad
Q_+=rac{Tau+k}{2},
]
[
S_-=rac{Sigma-h}{2},
qquad
Q_-=rac{Tau-k}{2}.
]
The two pair discriminants are
[
Delta_+=2Q_+-S_+^2,
qquad
Delta_-=2Q_--S_-^2.
]

For the family in Section 3,
[
Delta_+(s)
=
-a s-rac{((1+a)s+1)^2}{4},
	ag{6}
]
[
Delta_-(s)
=
(2+a)s-rac{((1-a)s-1)^2}{4}.
	ag{7}
]

As quadratics in (s), their discriminants are respectively
[
a(2a+1),
qquad
3(a+2).
]
For (p>13) these are nonzero.  The two quadratics are not proportional
(their common constant is (-1/4), while their leading coefficients differ),
so (Delta_+Delta_-) is not a polynomial square.

The standard quadratic-character bounds therefore give
[
oxed{
#{s:Delta_+(s),Delta_-(s)
	ext{ are both nonzero squares}}
=
rac p4+O(sqrt p).
}
	ag{8}
]

For every such (s), choose
[
d_pm^2=Delta_pm(s)
]
and set
[
x=rac{S_++d_+}{2},quad
w=rac{S_+-d_+}{2},
]
[
y=rac{S_-+d_-}{2},quad
z=rac{S_--d_-}{2}.
]
Then
[
(x,y,z,w)
]
is a genuine four-root record over (mathbf F_p) with the natural
coordinates of Section 3, hence with the common modular scalar level (D).

A fixed field element can occur as a positive root for at most two parameters
(s), because the equation
[
r^2+(S_+(s)-r)^2=Q_+(s)
]
is a genuine quadratic in (s).  The same holds for a negative root.
Consequently one field element occurs in at most four records.

A greedy conflict deletion therefore leaves
[
oxed{gg p}
	ag{9}
]
pairwise root-disjoint records over (mathbf F_p).  One may in particular
retain (asympsqrt p) records, so the first-prime scale is of the same
order as the square of the physical-root-set size.

This is still a **finite-field/modular control**, not an exact-integer
same-level counterexample.  It shows, however, that neither the natural edge
equation, the fixed modular level identity, nor endpoint-disjointness by
themselves eliminate the many-color translation geometry.

---

## 5. A global multiplicative character kills the sharp replication model

The crucial control is what happens if the same multiplicative character is
retained across all colors.

Let (alpha_c) be arbitrary unit complex numbers and define, for one
multiplicative character (chi),
[
A_chi
=
rac1p
sum_{c
e0}alpha_cchi(c)P_c,
]
where (P_c) is the shift permutation.

Average over the full character group.  Since the matrices are circulant,
or directly by expanding the fourth trace, additive-frequency orthogonality
forces
[
c_1+c_2=c_3+c_4,
]
while multiplicative-character orthogonality forces
[
c_1c_2=c_3c_4.
]
Over a field these two equations imply equality of unordered pairs:
[
{c_1,c_2}={c_3,c_4}.
]
The arbitrary phases (alpha_c) then cancel identically.

There are
[
2(p-1)^2-(p-1)
]
ordered surviving quadruples.  Hence
[
oxed{
rac1{p-1}sum_chi
|A_chi|_{S_4}^4
=
rac{2(p-1)^2-(p-1)}{p^3}
asymprac2p.
}
	ag{10}
]

More generally, for any set (Csubsetmathbf F_p^	imes) of (K) shift
colors,
[
oxed{
rac1{p-1}sum_chi
left|
rac1psum_{cin C}alpha_cchi(c)P_c
ight|_{S_4}^4
=
rac{2K^2-K}{p^3}.
}
	ag{11}
]

Thus at the atom scale
[
eta=p^{-1}
]
the full-character fourth trace is exactly at the desired
[
O(eta)
]
scale even for the sharp translation extremizer.

The same model that destroys color scalarization therefore **does not**
destroy a genuinely global character-average estimate.

---

## 6. Stress verdict

The fixed-((z,eta)) C01/C04 theorem survives this test.

What is ruled out is the following integration shortcut:

> prove the fourth-trace estimate separately for each ((z,eta)), forget
> the common character coordinate, and then regard the colors as an
> orthogonal/direct-sum family on the original record vertices.

The shift family loses a full endpoint-incidence factor under that
procedure.

What survives the stress test is a stronger and more specific possibility:

[
oxed{
	ext{retain one common multiplicative-character coordinate across all }
(z,eta)	ext{ before scalarization.}
}
	ag{12}
]

On the canonical extremizer this is precisely the missing saving.

Therefore the highest-value integration question is no longer merely
“are the ((z,eta)) graphs orthogonal?”  It is:

> Does the actual A02/A03 residue inversion produce a **single global
> character variable** whose fourth trace may be expanded before the
> ((z,eta)) sum, with the true cross-color phase (kappa(q,r)) retained?

If yes, a global holonomy calculation may close the nonneutral branch even
though the edge colors have maximal endpoint replication.  If no, the
translation model shows that a separate vertex-anchored Bessel/replication
bound is genuinely necessary.

---

## 7. Scope and next stress target

This checkpoint does **not** claim an exact-integer physical counterexample.
Section 4 is modular and is used only to show that the current finite-field
natural geometry does not itself suppress the translation extremizer.

The next C06 target is therefore exact and falsifiable:

1. reconstruct the character variable in the surrounding A02/A03
   decomposition before ((z,eta)) are fixed;
2. test whether one physical atom is copied into separate character spaces
   for different colors, or whether the character is truly global;
3. if global, expand the cross-color (S_4) holonomy and identify its
   equality locus;
4. if color-local, instantiate the shift model as a sharp replication
   obstruction and quantify the missing copy norm.

No global `STATUS.md` or `HANDOFF.md` edit is made.
