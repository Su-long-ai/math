# C07 checkpoint 07 — joint voltage/character pair graph is zero-dimensional on the generic boundary chart

**Status: PROVED generic joint pair-codegree (M^{o(1)}) via algebraic-group curve intersection.**  
Issue: #28. Branch: `research/c07-external-theorems`.

C04 checkpoint 38 and C08 checkpoint 22 leave one factor (n) when only
common boundary plus the single physical multiplicative-character holonomy is
used.  The free parameter is one target companion root on the second walk.

C08's genuine joint spectrum retains one more physical coordinate: the
multi-level B04 voltage.  This checkpoint proves that, on the generic
fixed-boundary chart, retaining **both** walk labels removes the free root
completely.

Fix the two full center records and one first-walk outer pair.  Hence its
ordered common boundary and its walk invariants are fixed.  Prescribe the
relative second-walk labels
[
(H,
u).
]
Then, outside the already-classified finite exceptional-boundary menu,
[
oxed{
#{	ext{second-walk outer pairs with the same boundary and prescribed }
(H,
u)}
le M^{o(1)}.
}
	ag{1}
]

The proof does not identify the two target chords.  It treats them as two
independent one-dimensional port variables and shows that the two resulting
curves in
[
mathbb G_a	imesmathbb G_m
]
cannot be group translates on the live positive endpoint-disjoint chart.

This is the exact stronger pair-state statement requested in the current C06
stress target.

---

## 1. One fixed port as a rational curve

Work with the depressed cubic
[
P_kappa(X)=X^3+kappa X
]
over one active prime
[
pequiv11pmod{12}.
]

Fix a live source chord
[
c=(x,y),
qquad
j=x-y
e0,
qquad
G=P_kappa(x)-P_kappa(y)
e0,
]
and a fixed graph-boundary root
[
z.
]

Write a target chord at that boundary as
[
d=(z,w),
qquad
q=z-w.
]

On the live B04 chart
[
q
e0,qquad q
e j.
]

### 1.1 Additive voltage coordinate

C08's genuine level-weighted B04 port voltage is
[
oxed{
zeta_{c,z}(q)
=
rac{qigl(G-qR_z(q)igr)}{j-q},
}
	ag{2}
]
where
[
R_z(q)
=
rac{P_kappa(z)-P_kappa(z-q)}q
=
q^2-3zq+3z^2+kappa.
	ag{3}
]

Equivalently,
[
zeta_{c,z}(q)
=
rac{
q^4-3zq^3+(3z^2+kappa)q^2-Gq
}{q-j}.
	ag{4}
]

Polynomial division gives
[
oxed{
egin{aligned}
zeta_{c,z}(q)
={}&q^3+(j-3z)q^2\
&+(j^2-3jz+kappa+3z^2)q\
&+O(1)
qquad(q	oinfty).
end{aligned}
}
	ag{5}
]

The denominator pole at (q=j) is genuine on the live endpoint-disjoint
positive chart.  Indeed cancellation would require
[
R_z(j)=G/j.
]
Since
[
G/j=x^2+xy+y^2+kappa,
qquad y=x-j,
]
this condition reduces to
[
3(x-z)(x+z-j)=0.
]
Thus
[
z=x
quad	ext{or}quad
z=-y.
	ag{6}
]
The first is a shared endpoint, excluded on the generic live chart; the
second is impossible on the retained positive physical tail.

Therefore
[
oxed{
operatorname{div}_infty(zeta_{c,z})
=
3[infty]+[j].
}
	ag{7}
]
In particular
[
deg(zeta_{c,z}:mathbf P^1	omathbf P^1)=4.
]

### 1.2 Multiplicative one-character coordinate

Let
[
	heta_{c,z}(q)
]
be the actual B09 quotient phase
[
	heta=lambda/mu
]
at this source and boundary.

C02's fixed-boundary theorem writes
[
	heta_{c,z}
=
C_{c,z}rac{N_{c,z}(q)}{D_{c,z}(q)}
	ag{8}
]
after the harmless affine change (w=z-q), with (N,D) genuine quadratics.

Outside the C02 exceptional boundary menu
[
mathcal Z_{m exc}(c),
qquad
|mathcal Z_{m exc}(c)|le2,
]
the two quadratics are coprime.  Hence
[
oxed{
deg(	heta_{c,z}:mathbf P^1	omathbf P^1)=2.
}
	ag{9}
]

Define the port curve
[
oxed{
Gamma_{c,z}
=
overline{
{(zeta_{c,z}(q),	heta_{c,z}(q)):q	ext{ live}}
}
subset
mathbf P^1	imesmathbf P^1.
}
	ag{10}
]

---

## 2. The port parameterization is birational

Let
[
K
=
mathbf F_p(zeta_{c,z}(q),	heta_{c,z}(q))
subset
mathbf F_p(q).
]
Put
[
d=[mathbf F_p(q):K].
]

Since
[
mathbf F_p(zeta)subset K,
]
the tower law and (degzeta=4) give
[
dmid4.
]
Likewise (deg	heta=2) gives
[
dmid2.
]
Thus
[
din{1,2}.
	ag{11}
]

Suppose (d=2).  By Lüroth,
[
K=mathbf F_p(h(q))
]
for a degree-two rational map
[
h:mathbf P^1	omathbf P^1.
]
Since (zetain K),
[
zeta=Zcirc h
]
for one rational (Z).

But the pole divisor of (zeta) is exactly
[
3[infty]+[j].
]

A pole of (Z) of order (m) pulls back with orders
[
m e_P,
]
where (e_Pin{1,2}) is the ramification index of (h).

Both observed pole orders (3) and (1) are odd, so both corresponding
points must be unramified.  If they lie over the same pole of (Z), their
orders must be equal, contradiction.  If they lie over distinct poles of
(Z), each unramified degree-two fibre contains a second point carrying the
same pole order, producing extra poles of (zeta), again a contradiction.

Therefore (d
e2), and
[
oxed{d=1.}
	ag{12}
]

So the map
[
qlongmapsto(zeta(q),	heta(q))
]
is birational onto (Gamma_{c,z}).

This pole-divisor argument is the key reason that a one-dimensional common
component below produces an actual Möbius reparameterization, rather than a
hidden degree-two correspondence.

---

## 3. The fixed joint walk labels are an intersection of two port curves

Now return to the second physical two-port walk.

Its two source port chords are fixed by the full center record:
[
c_3, c_4,
]
and its ordered graph boundary is fixed:
[
z_3=a,qquad z_4=b.
]

Let the two oriented port signs be
[
epsilon_3,epsilon_4in{pm1}.
]

For target gaps (q_3,q_4), the walk labels are
[
Z
=
epsilon_3zeta_3(q_3)
+
epsilon_4zeta_4(q_4),
	ag{13}
]
[
Q
=
	heta_3(q_3)^{epsilon_3}
	heta_4(q_4)^{epsilon_4}.
	ag{14}
]

Fix prescribed live values
[
Z=Z_0,qquad Q=Q_0.
]

Put
[
sigma=epsilon_4/epsilon_3in{pm1}.
]

After dividing (13) by (epsilon_3), the solution pairs are exactly the
intersection of (Gamma_3) with an algebraic-group translate of
(Gamma_4):
[
(zeta_3,	heta_3)
=
T_{Z_0,Q_0}(zeta_4,	heta_4),
	ag{15}
]
where (T) is a product of

- an affine translation/reflection on the additive coordinate; and
- multiplication and possibly inversion on the multiplicative coordinate.

These are automorphisms of
[
mathbb G_a	imesmathbb G_m.
]

The two curves have bounded absolute degree.  Hence either:

1. they have only (O(1)) geometric intersections; or
2. they share a positive-dimensional component.

Because each port curve is irreducible and birationally parameterized by
(mathbf P^1), case 2 forces equality of the transformed curves and hence a
Möbius reparameterization
[
oxed{
q_4=phi(q_3),
qquad
phiinoperatorname{PGL}_2(mathbf F_p).
}
	ag{16}
]

Thus the only possible power-sized pair fibre is a genuine group-translate
resonance between the two physical port curves.

---

## 4. Voltage poles force the Möbius map

Assume such a resonance exists.  The additive identity becomes
[
oxed{
zeta_3(q)+sigmazeta_4(phi(q))=C
}
	ag{17}
]
for a constant (C).

Write the source gaps and fixed boundaries as
[
j_3,j_4,
qquad
z_3,z_4.
]

By (7), both voltage functions have a pole of order three at infinity and a
pole of order one at their source gap.

Therefore (17) forces
[
phi(infty)=infty,
qquad
phi(j_3)=j_4.
]
So
[
phi(q)=alpha q+eta,
qquad
eta=j_4-alpha j_3.
	ag{18}
]

The leading coefficient in (5) is (1).  Comparing the (q^3) coefficient
in (17),
[
1+sigmaalpha^3=0.
]
Hence
[
alpha^3=-sigma.
	ag{19}
]

Because
[
pequiv11pmod{12},
]
we have
[
3
mid p-1,
]
so the cube map on (mathbf F_p^	imes) is bijective.  Therefore
[
oxed{alpha=-sigma.}
	ag{20}
]
Consequently
[
oxed{
eta=j_4+sigma j_3.
}
	ag{21}
]

---

## 5. The next two Laurent coefficients rule out every live resonance

From (5), define
[
A_i=j_i-3z_i,
]
[
B_i=j_i^2-3j_i z_i+kappa+3z_i^2.
]

Comparing the (q^2) coefficient in (17), using (20)--(21), gives
[
oxed{
4(j_3+sigma j_4)
=
3(z_3+sigma z_4).
}
	ag{22}
]

Comparing the (q) coefficient and then using (22) simplifies exactly to
[
oxed{
(j_3+sigma j_4)(z_3-sigma z_4)=0.
}
	ag{23}
]

There are now only two sign cases.

### 5.1 Same additive orientation: (sigma=+1)

Equation (23) is
[
(j_3+j_4)(z_3-z_4)=0.
]

On the live two-port word the ordered boundary roots are distinct:
[
z_3
e z_4.
]
Thus
[
j_3+j_4=0.
]
Equation (22) then gives
[
z_3+z_4=0,
]
impossible on the retained positive physical tail.

### 5.2 Opposite additive orientation: (sigma=-1)

Equation (23) is
[
(j_3-j_4)(z_3+z_4)=0.
]

Positive physical boundaries give
[
z_3+z_4
e0,
]
so
[
j_3=j_4.
]
Equation (22) then gives
[
z_3=z_4,
]
contrary to the live distinct-boundary condition.

Hence no group-translate resonance exists in either orientation:
[
oxed{
Gamma_3

e
T_{Z_0,Q_0}(Gamma_4)
}
	ag{24}
]
on the generic endpoint-disjoint positive chart.

Notice that the multiplicative coordinate is needed to obtain the
birational curve comparison, but the final resonance is killed already by
the first three terms of the **physical voltage**.

---

## 6. Joint pair degree

By Section 3 and (24), the two bounded-degree port curves meet in only
(O(1)) residue points for every prescribed live pair
[
(Z_0,Q_0).
]

Each residue solution lifts to only (M^{o(1)}) physical target chords on the
standard first-prime root core, and fixed exact (t_0) provenance contributes
only another (M^{o(1)}).

Therefore, for fixed center records, fixed ordered boundary, and prescribed
joint walk labels,
[
oxed{
deg_{(Z,Q)}
le
M^{o(1)}.
}
	ag{25}
]

Equivalently, after fixing the first-walk outer pair (x) and prescribed
relative word labels
[
(H,
u)
=
(Z(x)-Z(y),,Q(x)Q(y)^{-1}),
]
the number of second-walk outer pairs (y) is
[
oxed{M^{o(1)}.}
	ag{26}
]

This improves the one-character pair degree
[
nM^{o(1)}
]
from C04 checkpoint 38/C08 checkpoint 22 by a full factor (n) on the joint
spectral carrier.

---

## 7. Exceptional boundary menu

The birational proof used C02's generic fixed-boundary fact that
[
	heta_{c,z}
]
is a reduced quadratic-over-quadratic map.

For one source chord, C02 checkpoint
`fe09afa5bdd209813daeda4be3a9b4bb4c09d126`
shows that common numerator/denominator factors occur at at most two boundary
roots.

Thus (25)--(26) are proved outside a finite boundary menu per source.

Those exceptional cells are already isolated by C02 as a bounded
source-boundary exceptional graph and should be charged by the existing
fixed-boundary/atom-cap estimates.  This checkpoint does **not** silently
declare their total global mass zero.

The live generic pair-degree theorem is independent of those finitely many
boundary points.

---

## 8. External-theorem interpretation

The only general algebraic geometry used here is the standard bounded-degree
curve dichotomy:

> two irreducible curves in a fixed algebraic surface have bounded
> intersection unless they share a component.

The important project-specific step is stronger: the pole divisors of
(zeta) and the degree-two physical character coordinate prove that each
port curve is birational, so a shared component becomes an actual
(operatorname{PGL}_2) reparameterization.  The physical positive-tail
voltage expansion then excludes that reparameterization.

This is more precise than invoking a finite-field incidence theorem: no
square-root error term or support-density hypothesis appears.

---

## 9. Impact and successor

**PROVED on the generic boundary chart**
[
oxed{
	ext{common boundary + genuine additive voltage + one physical character}
Longrightarrow
M^{o(1)}
	ext{ pair-state degree}.
}
]

This is exactly the stronger pair-state theorem requested by the latest C06
stress instruction.

The next integration step is operator-theoretic:

1. insert (26) into C08's genuine joint
   ((H,
u))-collision/Schatten representation;
2. keep the original center weights (m_r^2m_{ar r}^2);
3. determine whether the resulting joint-cell direct sum gives a
   subpower global collision upper bound, or whether one final
   center-to-((H,
u)) replication norm remains;
4. separately pay the finite C02 exceptional-boundary menu.

No global `STATUS.md` or `HANDOFF.md` edit is made.
