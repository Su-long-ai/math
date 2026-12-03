# C01 checkpoint — the fixed-level center state \((C,\mathcal C)\) contains root-private affine-line carriers

**Status: PROVED physical modular countermodel / route no-go. Scalar eighth remains OPEN.**

The current whole-book strictness discussion naturally suggests controlling the joint difference energy of
\[
X(r)
=
\bigl(
C(r),\mathcal C(r)
\bigr)
\in
\mathbf F_q\times\mathbf F_q^3,
\qquad
\mathcal C(r)=(-\Psi(r),\Sigma(r),\Tau(r)).
\]

This checkpoint proves that no unconditional power saving
\[
E^+(X(\mathcal B))
\le
|\mathcal B|^{3-\eta}
\]
can hold even on the live fixed-level cubic center geometry.

For every fixed rational depressed cubic coefficient
\[
P_\kappa(X)=X^3+\kappa X,
\]
and all sufficiently large good primes outside a finite exceptional set, the fixed-level center image contains a genuine affine line in \((C,\mathcal C)\)-space carrying \(\gg q\) live centers and a root-private subfamily of size \(\gg q\).

Consequently, for a root-private family of \(K\asymp q\) centers,
\[
\boxed{
E_{\tau,\delta}
:=
\sum_{\tau,\delta}
n_{\tau,\delta}^2
\gg
K^3,
}
\tag{1}
\]
where
\[
\tau=C(r')-C(r),
\qquad
\delta=\mathcal C(r)-\mathcal C(r').
\]

Thus the exact C02 code shift does **not** by itself break the critical fixed-native-shift matching.

The new rank-six theorem for
\[
(\tau,\delta,H,\nu)
\]
is therefore sharp in an important sense: the genuine word label \((H,\nu)\) or cross-prime exact-integer structure is essential. The four-dimensional vertex difference \((\tau,\delta)\) alone can be fully additive.

---

## 1. Fixed-level pair-sum coordinates

Write the center record as two unordered source-side pairs
\[
(X,X_2),
\qquad
(Y_1,Y_2),
\]
and put
\[
A=X+X_2,
\qquad
B=Y_1+Y_2.
\]

Use
\[
h=A-B,
\qquad
\Sigma=A+B.
\]
Thus
\[
A=\frac{\Sigma+h}{2},
\qquad
B=\frac{\Sigma-h}{2}.
\tag{2}
\]

Let
\[
q_+=XX_2,
\qquad
q_-=Y_1Y_2.
\]

The exact/modular level is
\[
D
=
P_\kappa(X)+P_\kappa(X_2)
-
P_\kappa(Y_1)-P_\kappa(Y_2).
\tag{3}
\]

The natural quadratic coordinate is
\[
\Tau
=
X^2+X_2^2+Y_1^2+Y_2^2.
\tag{4}
\]

Using
\[
x^3+y^3=(x+y)^3-3xy(x+y),
\]
equations (2)--(4) give
\[
q_++q_-
=
\frac{A^2+B^2-\Tau}{2},
\tag{5}
\]
and
\[
D
=
A^3-B^3+\kappa h
-3(Aq_+-Bq_-).
\tag{6}
\]

For
\[
\Sigma\ne0,
\]
these two equations determine \(q_+,q_-\) affinely in \(\Tau\).

The lower pair score
\[
C
=
P_\kappa(Y_1)+P_\kappa(Y_2)
=
B^3-3Bq_-+\kappa B
\tag{7}
\]
is therefore affine in \(\Tau\).

A direct elimination gives
\[
\boxed{
C=
-\frac D2
+
\frac{
h(8D-6\Tau h+h^3-8h\kappa)
}{16\Sigma}
-\frac{\Sigma^3}{16}
+\Sigma\left(\frac{3\Tau}{8}+\frac\kappa2\right).
}
\tag{8}
\]

Meanwhile
\[
\boxed{
\Psi
=
\frac{h^4+4\kappa h^2-4Dh}{3}.
}
\tag{9}
\]

So at fixed \(D,h,\Sigma\), the complete vertex state
\[
(C,-\Psi,\Sigma,\Tau)
\]
moves on an affine line as \(\Tau\) varies.

---

## 2. A particularly simple live line

Take the q-native level
\[
D=0,
\]
the ordinary defect
\[
h=1,
\]
and
\[
\Sigma=3.
\]

Then
\[
A=2,
\qquad
B=1.
\]

Equation (8) becomes
\[
\boxed{
C
=
\Tau+\frac{4\kappa-5}{3}.
}
\tag{10}
\]

Equation (9) gives
\[
\boxed{
\mathcal C
=
\left(
-\frac{1+4\kappa}{3},
\ 3,
\ \Tau
\right).
}
\tag{11}
\]

Hence
\[
\boxed{
(C,\mathcal C)
=
\left(
\Tau+\frac{4\kappa-5}{3},
-\frac{1+4\kappa}{3},
3,
\Tau
\right),
}
\tag{12}
\]
an affine line of direction
\[
(1,0,0,1).
\]

This is already exactly the state whose difference labels are
\[
(\tau,\delta).
\]

---

## 3. There are linearly many physical centers on the line

For the specialization above, equations (5)--(6) give
\[
\boxed{
q_-
=
\frac{8-\kappa-3\Tau}{9},
}
\tag{13}
\]
\[
\boxed{
q_+
=
\frac{29+2\kappa-3\Tau}{18}.
}
\tag{14}
\]

The two source pairs are the roots of
\[
Z^2-2Z+q_+=0
\tag{15}
\]
and
\[
Z^2-Z+q_-=0.
\tag{16}
\]

Their discriminants are
\[
\boxed{
\Delta_+
=
\frac{2(3\Tau-11-2\kappa)}9,
}
\tag{17}
\]
\[
\boxed{
\Delta_-
=
\frac{12\Tau+4\kappa-23}{9}.
}
\tag{18}
\]

These are nonconstant affine functions of \(\Tau\).

They are proportional only at the single rational coefficient
\[
\kappa=-\frac74.
\tag{19}
\]

For
\[
\kappa\ne-\frac74,
\]
the two linear polynomials have distinct roots. Quadratic-character orthogonality therefore gives
\[
\boxed{
\#\{
\Tau:
\Delta_+,\Delta_-
\text{ are nonzero squares}
\}
=
\frac q4+O(1).
}
\tag{20}
\]

Indeed the mixed quadratic-character sum of two distinct affine linear factors is an absolute constant.

For the exceptional rational value
\[
\kappa=-\frac74,
\]
replace \(\Sigma=3\) by
\[
\Sigma=4.
\]
The corresponding two discriminants are
\[
\Delta_+
=
\frac{18\Tau-8\kappa-101}{24},
\]
\[
\Delta_-
=
\frac{30\Tau+8\kappa-103}{24},
\]
and they are proportional only when
\[
\kappa=-\frac{49}{16},
\]
which is different from \(-7/4\).

Thus the two fixed choices
\[
(h,\Sigma)=(1,3),(1,4)
\]
cover every fixed rational \(\kappa\), outside only finitely many reduction primes.

For all sufficiently large good primes, at least one of these two affine lines contains
\[
\boxed{\gg q}
\]
four-root residue centers.

---

## 4. Repeated-root values are only O(1)

For one admissible \(\Tau\), the two quadratic pairs might share a root.

Suppose a common root is \(x\). Then
\[
q_+=x(A-x),
\qquad
q_-=x(B-x).
\]

Since
\[
A-B=h\ne0,
\]
\[
q_+-q_-=xh.
\]
Thus
\[
x=\frac{q_+-q_-}{h},
\tag{21}
\]
an affine function of \(\Tau\).

Substituting (21) into either quadratic gives a genuine quadratic equation in \(\Tau\), because the slope of \(x\) is nonzero.

Hence only
\[
O(1)
\]
values of \(\Tau\) can make the two pairs share a root.

After deleting them, (20) still leaves \(\gg q\) genuine four-distinct centers.

---

## 5. A linear-size root-private subfamily

As \(\Tau\) varies:

- the top unordered pair has fixed sum \(A\) and product \(q_+(\Tau)\);
- the bottom unordered pair has fixed sum \(B\) and product \(q_-(\Tau)\).

Both products vary nontrivially with \(\Tau\).

Therefore two distinct \(\Tau\)-values cannot make two top pairs share exactly one root: with fixed sum, one common root determines the other and hence the whole unordered pair, forcing the same product and the same \(\Tau\).

The same statement holds for bottom pairs.

A conflict between the top pair at \(\Tau\) and the bottom pair at \(\Tau'\) can occur only through one of the two top roots. Each such root determines at most one bottom product and hence at most one \(\Tau'\).

Thus the conflict graph on the \(\gg q\) live centers has
\[
\boxed{
\Delta_{\rm conflict}\le4.
}
\tag{22}
\]

A greedy 5-colouring gives a root-private class of size
\[
\boxed{
K\gg q.
}
\tag{23}
\]

Every selected center uses four roots distinct from every other selected center.

---

## 6. Joint native/code difference energy is critical

On the affine line (12),
\[
C(\Tau)=\alpha\Tau+\beta,
\]
with
\[
\alpha\ne0,
\]
and
\[
\mathcal C(\Tau)
=
(\mathcal C_1,\mathcal C_2,\Tau).
\]

Therefore for two centers
\[
r_{\Tau_1},r_{\Tau_2},
\]
the joint difference label is
\[
\boxed{
(\tau,\delta)
=
\left(
\alpha(\Tau_2-\Tau_1),
\ 0,\ 0,\ \Tau_1-\Tau_2
\right),
}
\tag{24}
\]
up to the harmless sign convention in \(\delta\).

So the entire four-dimensional difference label depends on the single scalar
\[
\Tau_2-\Tau_1.
\]

Let
\[
\mathcal T
\subset\mathbf F_q
\]
be the \(\Tau\)-set of the root-private class, with
\[
|\mathcal T|=K\gg q.
\]

Its joint difference energy is exactly the ordinary additive energy
\[
E^+(\mathcal T).
\]

Cauchy gives
\[
E^+(\mathcal T)
\ge
\frac{K^4}{q}.
\]

Since
\[
K\asymp q,
\]
\[
\boxed{
E_{\tau,\delta}
\gg
K^3.
}
\tag{25}
\]

Thus the \(K^3\) critical scale is physically realizable on a root-private modular cubic carrier.

No abstract Freiman or Latin-square model is needed.

---

## 7. Consequence for the whole-book frontier

This construction kills the proposed shortcut

\[
\text{“exact code shift }\delta
+\text{ native shift }\tau
\text{ automatically gives difference-energy strictness.”}
\]

It does not.

Even with

- fixed q-native level;
- four distinct roots per center;
- global root privacy;
- exact C02 single-record code;
- and genuine cubic centers,

the combined vertex state
\[
(C,\mathcal C)
\]
may lie on an affine line of linear size.

Therefore the C02 code-shift energy bound
\[
\sum_\delta m(\delta)^2\le M^{o(1)}K^3
\]
and the fixed-\(\tau\) matching are jointly sharp at the support level.

The new rank-six theorem for
\[
(\tau,\delta,H,\nu)
\]
remains useful because the **word label** \((H,\nu)\) supplies the missing transversality. But forgetting \((H,\nu)\) before the whole-book upper can lose the full factor \(K\).

The only remaining ways to obtain strictness are now genuinely stronger:

1. use the real word label \((H,\nu)\) together with \((\tau,\delta)\);
2. exploit the second-prime / exact-integer CRT provenance to rule out an affine-line carrier lifting to the synchronized physical book;
3. show that any modular affine-line carrier has strict word-label dispersion;
4. or extract an exact bounded-degree carrier paid by cross-prime incidence.

No further theorem on \((\tau,\delta)\)-energy alone can close the proof.

No global STATUS.md / HANDOFF.md edit is made.
