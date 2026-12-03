# C01 checkpoint — one physical output root gives constant cross-delta full-frequency Gram fibre

**Status: PROVED cross-delta aggregate degree bound on the live endpoint-disjoint nonzero-potential branch. This closes the fixed-power rooted-row-fan alternative at the target operator scale. Scalar eighth remains OPEN on the other global branches.**

The latest integrator checkpoint proves that a fixed-power excess in the
union of the full-frequency fixed-\(\delta\) Gram relations would force one
physical conditional state to see
\[
n^{1+\sigma-o(1)}
\]
distinct opposite score rows.

For the actual C01 Gram equations this superlinear rooted fan cannot occur.

More strongly:

> Fix one physical input conditional state \(e\).  Across **all** output
> rows \(h\), all row differences \(\delta=g-h\), and all Mellin scalings,
> fixing any one prescribed physical root in any one prescribed output
> role leaves only \(O_P(1)\) compatible output conditional states.

On the standard cleaned prime pool \(p\equiv11\pmod{12}\), the pair
potentials of every endpoint-distinct alternate pair are nonzero, so the
constant is supplied directly by A01's \((T,\Phi)\) pair-code theorem.

Since there are only \(n\) physical roots and four output roles, the whole
cross-\(\delta\) relation from one fixed input state has degree
\[
\boxed{O_P(nM^{o(1)})}.
\tag{1}
\]

The same holds in reverse.

Consequently the true row-weighted cross-\(\delta\) union kernel, whose
entries have modulus at most \(n^{-2+o(1)}\), satisfies
\[
\boxed{
\|K_{\rm cross-\delta}\|_{2\to2}
\le n^{-1+o(1)}.
}
\tag{2}
\]

Thus the concentrated cross-\(\delta\) branch reaches the required target
operator scale without a bare \(\delta\)-Fourier transform and without
inventing a new spectral projector.

---

## 1. Recall the exact full-frequency Gram equations

Fix an input row \(g\) and one physical conditional state
\[
e=((x,y),(x',y'))\in\mathcal R_g^2.
\]

For an output state in row
\[
h=g-\delta,
\]
write
\[
e'=((u,v),(u',v'))\in\mathcal R_h^2.
\]

Use the alternate pair vertices
\[
U_0=(x,y'),\qquad V_0=(y,x'),
\]
\[
U_1=(u',v),\qquad V_1=(v',u).
\]

The genuine \((\gamma,r,s)\)-orthogonality proved in the fixed-\(\delta\)
checkpoint gives
\[
\boxed{
T(U_0)=T(V_0)=T(U_1)=T(V_1)=:C
}
\tag{3}
\]
and, after eliminating the true dual-hyperbola scaling,
\[
\boxed{
\Phi(U_1)\Phi(V_1)
=
\Phi(U_0)\Phi(V_0)
=:K.
}
\tag{4}
\]

Here
\[
T(a,b)=P(a)+P(b),
\qquad
\Phi(a,b)=\phi(a)+\phi(b).
\]

For a fixed input state \(e\), both \(C\) and \(K\) are fixed.

The important point is that (3)--(4) no longer contain \(h\), \(\delta\),
or the Mellin scaling as free parameters.

---

## 2. Pair potentials are nonzero on the live endpoint-disjoint core

After the standard affine depression and rescaling,
\[
P_\kappa(z)=z^3+\kappa z,
\]
and the A01 quadratic pair potential is a fixed nonzero scalar multiple of
\[
Q(a,b)=a^2+b^2.
\tag{5}
\]

The retained first-prime pool satisfies
\[
p\equiv11\pmod{12},
\]
hence
\[
p\equiv3\pmod4.
\]

Therefore
\[
a^2+b^2=0
\]
in \(\mathbf F_p\) forces
\[
a=b=0.
\]

The live generic Gram sector is endpoint-disjoint and has distinct physical
roots in each alternate pair.  Hence
\[
\boxed{
\Phi(U_0),\Phi(V_0),\Phi(U_1),\Phi(V_1)\ne0.
}
\tag{6}
\]

In particular
\[
\boxed{K\ne0.}
\tag{7}
\]

The unique zero-coordinate/repeated-pair lane is already outside the live
endpoint-disjoint branch and may remain on its existing paid ledger.

---

## 3. Fix one output root

Fix the output role \(u\) and prescribe one physical root
\[
u=u_0.
\]

From
\[
T(V_1)=C,
\qquad
V_1=(v',u_0),
\]
we obtain
\[
P(v')=C-P(u_0).
\tag{8}
\]

On the cleaned A01 root core, the map
\[
P:A_p\to\mathbf F_p
\]
is injective.

Hence (8) determines
\[
\boxed{v'}
\]
uniquely if a physical solution exists.

Therefore the complete alternate pair
\[
V_1=(v',u_0)
\]
is fixed.

Its pair potential
\[
\Phi(V_1)
\]
is fixed and nonzero by (6).

Equation (4) now fixes the other pair potential:
\[
\boxed{
\Phi(U_1)=K/\Phi(V_1).
}
\tag{9}
\]

Together with
\[
T(U_1)=C,
\tag{10}
\]
the pair \(U_1=(u',v)\) lies in one fixed A01 \((T,\Phi)\)-cell.

A01's modular pair-code theorem gives
\[
\boxed{
\#\{(u',v):
T(u',v)=C,\ 
\Phi(u',v)=K/\Phi(V_1)\}
\le 6.
}
\tag{11}
\]

Thus
\[
\boxed{
\#\{e':
e\ \mathcal G\ e',
\ u(e')=u_0\}
\le 6M^{o(1)}
}
\tag{12}
\]
across **all** output rows, all \(\delta\), and all Mellin scalings.

Every exact-carry, B09/A02, endpoint-disjoint, orientation, or lift
restriction only thins this fibre.

---

## 4. Every output root role has the same constant fibre

The argument is symmetric in the four output roots.

- Fix \(u\): \(T(V_1)=C\) fixes \(v'\), then (4) and the pair-code fix
  \(U_1\).
- Fix \(v'\): the same equation fixes \(u\), then fixes \(U_1\).
- Fix \(u'\): \(T(U_1)=C\) fixes \(v\), then (4) fixes \(\Phi(V_1)\), and
  \((T,\Phi)\) fixes \(V_1\).
- Fix \(v\): symmetric to \(u'\).

Therefore for every prescribed physical root \(r_0\) and every prescribed
one of the four output roles,
\[
\boxed{
\deg_{r_0,\mathrm{role}}
\le 6M^{o(1)}.
}
\tag{13}
\]

No row label has been fixed in (13).

---

## 5. Aggregate cross-delta degree

There are only
\[
|A|=n
\]
physical roots.

Assign every compatible output state \(e'\) to, say, its first output root
\(u\).  Equation (12) gives
\[
\deg^+(e)
\le
\sum_{u_0\in A}
6M^{o(1)}
\le
\boxed{6nM^{o(1)}}.
\tag{14}
\]

No factor four is even needed because one fixed role is enough to partition
the output states.

Interchanging input and output gives the same bound in reverse:
\[
\boxed{
\deg^-(e')
\le
6nM^{o(1)}.
}
\tag{15}
\]

Thus the union over every crossed row difference satisfies
\[
\boxed{
\deg_\pm
\le
n^{1+o(1)}.
}
\tag{16}
\]

This is stronger than the integrator's inverse statement: a state cannot see
\(n^{1+\sigma}\) distinct row colours because it cannot even see more than
\(n^{1+o(1)}\) total compatible output states.

---

## 6. Weighted operator consequence

Use the true conditional-state weights from the fixed-\(\delta\) Gram:
\[
0<\omega_e\le n^{-2+o(1)}.
\]

Allow arbitrary physical unit phases and define
\[
K(e,e')
=
1_{\{e\mathcal G e'\}}
u_{e,e'}
\sqrt{\omega_e\omega_{e'}}.
\tag{17}
\]

Hence
\[
|K(e,e')|
\le
n^{-2+o(1)}.
\tag{18}
\]

By (14)--(15),
\[
\sup_e\sum_{e'}|K(e,e')|
\le
n^{-1+o(1)},
\tag{19}
\]
and
\[
\sup_{e'}\sum_e|K(e,e')|
\le
n^{-1+o(1)}.
\tag{20}
\]

Schur therefore gives
\[
\boxed{
\|K\|_{2\to2}
\le
n^{-1+o(1)}.
}
\tag{21}
\]

Because the proof took absolute values of arbitrary edge phases, (21)
requires no cancellation and is automatically compatible with the actual
paired B09/cofactor phase.

It also uses no Fourier transform in
\[
\delta=g-h.
\]

---

## 7. Relation to the latest rooted-row-fan inverse

The latest integrator inverse states that
\[
\|K\|
\ge
n^{-1+\sigma-o(1)}
\]
would force one state to see
\[
n^{1+\sigma-o(1)}
\]
distinct \(\delta\)-colours.

Equation (16) rules this out directly for every fixed
\[
\sigma>0.
\]

More precisely, (21) already gives the target
\[
n^{-1+o(1)}
\]
without passing through the inverse.

Thus the cross-\(\delta\) concentrated branch cannot be the source of a
fixed-power violation once the full \((\gamma,r,s)\) Gram equations and the
live nonzero pair-potential core are retained together.

---

## 8. Scope and mandatory caveats

This checkpoint does **not** claim the unrestricted scalar eighth closed.

It closes the specific concentrated full-frequency cross-\(\delta\) operator
branch described by the latest integrator handoff.

The proof relies on:

1. the genuine full-frequency equations (3)--(4), including the
   \(\gamma\)-orthogonality pair-score identity;
2. injectivity of \(P\) on the cleaned first-prime root core;
3. the standard prime restriction \(p\equiv3\pmod4\);
4. endpoint-disjoint alternate pairs, which remove the zero pair-potential
   point;
5. the genuine A01 fixed-\((T,\Phi)\) pair-code bound.

Do not apply (21) to a raw pre-\(\gamma\)-orthogonality kernel or to a sector
where the zero-potential/repeated-pair lane has not been separated.

---

## 9. Successor

If main audit accepts (21), remove P0-B's concentrated cross-\(\delta\)
rooted-fan branch from the live frontier.

The remaining highest-value routes are then:

1. P0-A: strictness/stability at the edge-uniform physical
   \(n^4\)-pair saturation line;
2. P0-C: higher-return \(m=5,8,\ge9\) operator placement on the
   common-boundary theta.

No global STATUS.md or HANDOFF.md edit is made.
