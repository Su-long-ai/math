# C01 checkpoint — fixed target potential pair plus normalized second-row coordinate has absolute fibre

**Status: PROVED absolute target fibre and two-source recoupled common-target corollary. Scalar eighth remains OPEN at the global same-character TT* aggregation.**

Work over one good first-prime field of characteristic \(>3\) with depressed cubic
\[
P_\kappa(X)=X^3+\kappa X.
\]

Let one target conditional record be
\[
d=((u,v),(u',v'))
\]
with both original chords in the same nonzero row
\[
h=P_\kappa(u)-P_\kappa(v)
 =P_\kappa(u')-P_\kappa(v')\ne0.
\]

Put
\[
k_1=u'-v'\ne0,
\qquad
s_1(d)=\frac{h}{k_1^2}.
\]

Normalize the two native pair potentials by harmless fixed affine scaling so that
\[
A=u^2+(v')^2,
\qquad
B=v^2+(u')^2.
\]

Then:

> Fix \(A,B\) and one live value
> \[
> \sigma=s_1(d)\ne0.
> \]
> The geometric residue fibre contains at most
> \[
> \boxed{24}
> \]
> ordered target records.

Hence at physical lift resolution
\[
\boxed{
(A,B,s_1)
\Longrightarrow
M^{o(1)}
\text{ physical target records}.
}
\tag{1}
\]

This immediately upgrades the recoupled native-character forward Bessel geometry:

> Fix two source records \(q_0,q_1\) whose native potential points
> \[
> P_i=(A_i,B_i)
> \]
> are distinct. Fix one target normalized coordinate
> \[
> s_1(d)=\sigma
> \]
> and two prescribed recoupled labels
> \[
> \Lambda_{q_i}(d)=\rho_i,
> \qquad
> \Lambda_q(d)=\frac{W_\square(q,d)}{r_1(q)-s_1(d)}.
> \]
> Then there are at most
> \[
> \boxed{48M^{o(1)}}
> \]
> physical common targets \(d\).

With the true atom mass
\[
b_d\le n^{-2},
\]
the corresponding common-target mass is therefore
\[
\boxed{n^{-2+o(1)}}.
\tag{2}
\]

This is the atom-scale two-source refinement missing from the one-sided \(n^{-1}\) recoupled Bessel theorem.

---

## 1. Algebraic system at fixed \((A,B,\sigma)\)

The second original chord satisfies
\[
P_\kappa(u')-P_\kappa(v')
=
\sigma(u'-v')^2.
\]

Since
\[
P_\kappa(u')-P_\kappa(v')
=
(u'-v')
\left(u'^2+u'v'+v'^2+\kappa\right)
\]
and \(u'-v'\ne0\), this is equivalent to
\[
\boxed{
u'^2+u'v'+v'^2+\kappa
-\sigma(u'-v')=0.
}
\tag{3}
\]

The full fixed-fibre system in \((u,v,u',v')\) is
\[
F_1=u^2+(v')^2-A=0,
\tag{4}
\]
\[
F_2=v^2+(u')^2-B=0,
\tag{5}
\]
\[
F_3=P_\kappa(u)-P_\kappa(v)
-\sigma(u'-v')^2=0,
\tag{6}
\]
\[
F_4=u'^2+u'v'+v'^2+\kappa
-\sigma(u'-v')=0.
\tag{7}
\]

Their degrees are
\[
2,\ 2,\ 3,\ 2.
\]

It suffices to prove that the projective closure has no positive-dimensional component.

---

## 2. Projective points at infinity

Homogenize by \(T\) and set
\[
T=0.
\]

The leading equations are
\[
u^2+(v')^2=0,
\tag{8}
\]
\[
v^2+(u')^2=0,
\tag{9}
\]
\[
u^3-v^3=0,
\tag{10}
\]
\[
u'^2+u'v'+v'^2=0.
\tag{11}
\]

A projective solution cannot have \(v'=0\); then (8), (11), (9) force
\[
u=u'=v=0.
\]

Normalize
\[
v'=1.
\]

Let
\[
\zeta^2+\zeta+1=0,
\qquad
\iota^2=-1.
\]

Equation (11) gives
\[
u'=\zeta
\]
with the two primitive cube-root choices.

Equation (8) gives
\[
u=\varepsilon\iota,
\qquad
\varepsilon\in\{\pm1\}.
\]

From (9),
\[
v=\varepsilon'\iota\zeta.
\]

Equation (10) requires
\[
u^3=v^3.
\]
Because \(\zeta^3=1\), this forces
\[
\varepsilon'=\varepsilon.
\]

Thus the complete infinity set consists of only four geometric points
\[
\boxed{
[u:v:u':v':T]
=
[\varepsilon\iota:
 \varepsilon\iota\zeta:
 \zeta:
 1:
 0].
}
\tag{12}
\]

---

## 3. No formal curve branch can pass through an infinity point

Fix one point (12). Suppose a formal one-dimensional branch approaches it.

Use \(v'\) as the large affine parameter:
\[
v'=t.
\]

Write
\[
u'
=
\zeta t+a_0+O(t^{-1}).
\tag{13}
\]

Insert this into (7). The coefficient of \(t\) gives
\[
(2\zeta+1)a_0
-\sigma(\zeta-1)=0,
\]
so
\[
\boxed{
a_0
=
\sigma\frac{\zeta-1}{2\zeta+1}.
}
\tag{14}
\]

Equation (4) gives
\[
u
=
\varepsilon\iota\,t
+O(t^{-1}),
\tag{15}
\]
with no constant term.

Equation (5), using (13), gives
\[
v
=
\varepsilon\iota\zeta\,t
+\varepsilon\iota a_0
+O(t^{-1}).
\tag{16}
\]

Inspect the coefficient of \(t^2\) in (6). Up to a harmless overall sign it is
\[
\sigma(\zeta-1)
\left[
\frac{3\varepsilon\iota\zeta^2}{2\zeta+1}
-(\zeta-1)
\right].
\tag{17}
\]

The live factors \(\sigma\) and \(\zeta-1\) are nonzero.

If the bracket vanished, then
\[
\varepsilon\iota
=
\frac{(\zeta-1)(2\zeta+1)}{3\zeta^2}.
\tag{18}
\]

But
\[
(\zeta-1)(2\zeta+1)
=
2\zeta^2-\zeta-1
=
3\zeta^2
\tag{19}
\]
using \(\zeta^2+\zeta+1=0\).

So (18) would force
\[
\varepsilon\iota=1,
\]
impossible because
\[
(\varepsilon\iota)^2=-1
\]
in odd characteristic.

Therefore (17) is nonzero at every infinity point. No formal positive-dimensional branch reaches infinity.

---

## 4. Zero-dimensionality and Bézout

Every positive-dimensional affine component has projective closure meeting the hyperplane at infinity. Section 3 rules this out.

Therefore the fixed-\((A,B,\sigma)\) fibre is zero-dimensional.

By Bézout,
\[
\deg V(F_1,F_2,F_3,F_4)
\le
2\cdot2\cdot3\cdot2
=
\boxed{24}.
\tag{20}
\]

This proves (1). All physical cleanups only thin the fibre.

---

## 5. Two recoupled labels pin at most two target potential points

Fix two source records \(q_0,q_1\) with distinct native potential points
\[
P_i=(A_i,B_i),
\qquad
P_0\ne P_1.
\]

Fix
\[
s_1(d)=\sigma
\]
and prescribed recoupled values
\[
\Lambda_{q_i}(d)=\rho_i.
\]

By definition,
\[
W_\square(q_i,d)
=
(r_1(q_i)-\sigma)\rho_i
=:c_i.
\tag{21}
\]

Thus the target potential point \(P=(A,B)\) obeys
\[
(A-A_0)(B-B_0)=c_0,
\tag{22}
\]
\[
(A-A_1)(B-B_1)=c_1.
\tag{23}
\]

Subtracting cancels \(AB\) and gives a nontrivial affine line because \(P_0\ne P_1\). Intersecting it with the first nondegenerate hyperbola gives at most two target potential points:
\[
\boxed{
\#\{(A,B)\}\le2.
}
\tag{24}
\]

For each such point, Section 4 leaves at most 24 residue target records. Hence
\[
\boxed{
\#\{d:
s_1(d)=\sigma,\ 
\Lambda_{q_0}(d)=\rho_0,\ 
\Lambda_{q_1}(d)=\rho_1
\}
\le48
}
\tag{25}
\]
geometrically, and \(48M^{o(1)}\) physically.

---

## 6. Weighted common-target consequence

Every physical target record carries
\[
b_d=\frac1{n^2N_{h(d)}}\le n^{-2}.
\]

Therefore
\[
\boxed{
\sum_{\substack{
d:
s_1(d)=\sigma,\\
\Lambda_{q_0}(d)=\rho_0,\\
\Lambda_{q_1}(d)=\rho_1
}}
b_d
\le
n^{-2+o(1)}.
}
\tag{26}
\]

This is one full power stronger than the one-source fixed-\((C_d,s_1)\) cap \(n^{-1+o(1)}\).

---

## 7. Equal-source-potential exception

The argument in Section 5 requires
\[
P_0\ne P_1.
\]

If
\[
P_0=P_1,
\]
the two hyperbolas may coincide.

This sector must not be hidden. Existing C01 theorems already give:
- fixed potential point has only \(n^{-1+o(1)}\) total physical mass at coarse scale;
- after adding original row or cofactor phase, physical incidence is bounded degree;
- fixed \((P,\lambda_{\rm cof})\) is \(M^{o(1)}\) outside one paid exceptional cell.

So equal-\(P\) has a separate vertex-mass/refinement route, but is not claimed closed here by (26).

---

## 8. Exact successor

Expand the second moment of the recoupled forward Bessel family from the preceding C01 checkpoint.

The next check is purely operator-typing:

> does the same-character \(TT^\ast\) equality for two source states fix the two recoupled labels \((\rho_0,\rho_1)\) at one common \(s_1\)-block in exactly the form required by (26)?

If YES, the distinct-potential source sector receives the atom-scale \(n^{-2+o(1)}\) common-target bound using only the one physical character once.

If NO, record the actual ratio/cross-product relation produced by character orthogonality and attack that relation directly; do not replace it by two independent label equalities.

No global STATUS.md / HANDOFF.md edit is made.
