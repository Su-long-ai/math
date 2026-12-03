# C05 checkpoint 16 — every prescribed nontrivial exact leading multiplier has bounded closing fibre

**Status: PROVED nontrivial-multiplier closing theorem + elimination of all leading-multiplier resonance on a common-boundary theta pair, modulo the existing B03/A05 root-private arm hypotheses. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

B04 checkpoint 09 shows that the exact cubic correspondence on one native
edge has three leading branches:

\[
(\mu-1)Q_e(\mu)=0.
\]

The root \(\mu=1\) is the all-unity branch, already handled by C05
checkpoint 15 through exact path-voltage dispersion.

This checkpoint treats every prescribed **nontrivial** leading multiplier

\[
m\ne1.
\]

After the standard affine depression

\[
P_\kappa(X)=X^3+\kappa X,
\]

fix:

- the closing graph pair \((D,C)\);
- its graph gap
  \[
  r=C-D\ne0;
  \]
- the exact nonzero edge level \(t\);
- one prescribed nontrivial multiplier \(m\ne1\).

Then the set of physical closing companion pairs \((A,B)\) for which

\[
Q_e(m)=0
\]

has uniformly bounded residue fibre:

\[
\boxed{
\#\{(A,B):\text{fixed }(D,C,t),\ Q_e(m)=0\}
\le12
}
\]

on the generic chart.

The proof is an exact resultant calculation.  If the generic degree-six
leading coefficient vanishes, the only exceptional multiplier is

\[
m=1+\frac rD
\]

(with \(D\ne0\)), and the resultant collapses to an explicit square which
is still nonzero because \(t\ne0\).

Consequently every non-all-unity path-branch product condition is a proper
bounded-degree algebraic condition on the long-arm code.  Combining this
with checkpoint 14's long-arm hypersurface avoidance and checkpoint 15's
all-unity voltage dispersion yields:

> One may choose two common-boundary theta arms so that their exact leading
> multiplier spectra intersect only in the unavoidable all-unity value
> \(1\), and their all-unity voltages are different.

For their closed traversal:

- no branch tuple with a nontrivial leading multiplier has total multiplier
  \(1\);
- the sole remaining all-unity tuple has nonzero \(W^{-2}\) coefficient.

Hence the exact return correspondence has **no identity component** on this
theta pair.

This removes the second B04 identity mechanism from the fixed-length
common-boundary interface.  The remaining task is quantitative:
retain enough of the original row-normalized bad mass through the A05/B03
properized theta extraction.

---

## 1. Exact closing companion curve

Work with

\[
P_\kappa(X)=X^3+\kappa X.
\]

Fix a closing graph edge

\[
D\to C=D+r,
\qquad
r\ne0,
\]

and exact native level

\[
P(A)-P(B)-P(C)+P(D)=t,
\qquad
t\ne0.
\]

Put

\[
j=A-B,
\qquad
A=B+j.
\]

The closing companion equation is

\[
\boxed{
F(B,j)
=
P_\kappa(B+j)-P_\kappa(B)
-
\bigl(t+P_\kappa(C)-P_\kappa(D)\bigr)
=
0.
}
\tag{1}
\]

Expanding,

\[
\boxed{
\begin{aligned}
F(B,j)
={}&
3jB^2+3j^2B+j^3+\kappa j\\
&-3D^2r-3Dr^2-r^3-\kappa r-t.
\end{aligned}
}
\tag{2}
\]

For fixed nonzero \(j\), this is a genuine quadratic in \(B\).

---

## 2. Exact nontrivial leading-multiplier equation

Use the B04 exact shape variables

\[
\alpha=\frac jr,
\qquad
L=\frac{B-D}{r}.
\]

Set

\[
A_1=(L+\alpha)^2-L^2-1,
\]

\[
A_2=(L+\alpha)^3-L^3-1.
\]

B04 checkpoint 09 gives the nontrivial leading branches as the roots of

\[
\boxed{
Q_e(\mu)
=
A_2(\mu-1)^2
+
3A_1(\mu-1)
+
3(\alpha-1).
}
\tag{3}
\]

Fix

\[
m\ne1.
\]

After multiplying by \(r^3\), the equation

\[
Q_e(m)=0
\]

becomes a polynomial

\[
\boxed{
G_m(B,j)=0
}
\tag{4}
\]

of degree two in \(B\) and bounded degree in \(j\).

No denominator depending on \(B\) remains.

---

## 3. Eliminate the companion base point

Take

\[
\boxed{
R_m(j)
=
\operatorname{Res}_B(F(B,j),G_m(B,j)).
}
\tag{5}
\]

A direct symbolic elimination gives

\[
\boxed{
\deg_j R_m\le6.
}
\tag{6}
\]

Its degree-six coefficient is

\[
\boxed{
[j^6]R_m
=
27(m-1)^2
\bigl(r-D(m-1)\bigr)^2.
}
\tag{7}
\]

Therefore, if

\[
r-D(m-1)\ne0,
\]

then

\[
R_m\not\equiv0
\]

and there are at most six possible \(j\)'s.

For every such nonzero \(j\), equation (2) gives at most two \(B\)'s.
Hence

\[
\boxed{
\#(A,B)\le12.
}
\tag{8}
\]

---

## 4. The only leading-coefficient exception is still nonidentity

Suppose the coefficient in (7) vanishes.

Because \(m\ne1\) and \(r\ne0\), this forces

\[
D\ne0,
\qquad
\boxed{
m=1+\frac rD=\frac CD.
}
\tag{9}
\]

Substituting (9) into the **entire** resultant yields the exact identity

\[
\boxed{
R_{1+r/D}(j)
=
\frac{
9j^2r^4
\bigl(\kappa(r-j)+t\bigr)^2
}{D^4}.
}
\tag{10}
\]

This is never the zero polynomial:

- if \(\kappa=0\), then
  \[
  R_{1+r/D}(j)
  =
  \frac{9j^2r^4t^2}{D^4},
  \]
  and \(t\ne0\);
- if \(\kappa\ne0\), its only possible nonzero gap root is
  \[
  \boxed{
  j=r+\frac t\kappa.
  }
  \tag{11}
  \]

At that single \(j\), equation (2) still has at most two \(B\)'s.

Thus the exceptional multiplier has an even stronger bound:

\[
\boxed{
\#(A,B)\le2.
}
\tag{12}
\]

Combining (8) and (12) proves the uniform \(12\)-fibre theorem.

If \(D=0\), the coefficient (7) is

\[
27(m-1)^2r^2\ne0,
\]

so the exceptional subcase never occurs.

---

## 5. Properness of every non-all-unity branch-product level

Consider one fixed-length common-boundary arm

\[
\mathcal P=(e_1,\ldots,e_k)
\]

with traversal signs \(\varepsilon_i\).

For every exact edge there are three leading branches:

- the unity branch \(\mu_i=1\);
- two nontrivial roots of \(Q_{e_i}\).

Fix a branch pattern

\[
\sigma=(\sigma_1,\ldots,\sigma_k)
\]

which is **not** all-unity.

Its path leading multiplier is

\[
\boxed{
M_\sigma(\mathcal P)
=
\prod_{i=1}^k
\mu_{i,\sigma_i}^{\varepsilon_i}.
}
\tag{13}
\]

Fix a prescribed value

\[
M_\sigma(\mathcal P)=m_0.
\]

Since \(\sigma\) is not all-unity, choose one edge \(e_j\) on which
\(\sigma_j\) is nontrivial.

Freeze the other \(k-1\) edges.

Then (13) prescribes one fixed nontrivial value

\[
\boxed{
\mu_{j,\sigma_j}=m_*
\ne1
}
\tag{14}
\]

on the remaining edge.

By the closing theorem above, the companion pair on \(e_j\) lies in a
bounded algebraic fibre.

Therefore the condition

\[
M_\sigma=m_0
\]

is not an identity on the generic arm code.

After taking the finite branch norm/resultant, it pulls back to a nonzero
bounded-degree polynomial in the long-arm code from checkpoint 14.

This conclusion also covers

\[
m_0=1.
\]

The fact that the **all-unity** pattern has product \(1\) identically is
irrelevant because it has been excluded from \(\sigma\).

---

## 6. Avoid nontrivial multiplier resonance on one arm

There are only

\[
3^k-1
\]

non-all-unity branch patterns, a fixed number because \(k\) is fixed.

Use checkpoint 14's long-arm hypersurface avoidance with the finite menu

\[
\boxed{
M_\sigma=1
\qquad
(\sigma\ne\mathbf 1).
}
\tag{15}
\]

Because every condition in (15) is a proper bounded-degree condition by
Section 5, retain a common-boundary arm

\[
\mathcal P
\]

such that

\[
\boxed{
M_\sigma(\mathcal P)\ne1
\quad
\text{for every non-all-unity }\sigma.
}
\tag{16}
\]

Thus the value \(1\) occurs in the leading spectrum of \(\mathcal P\) only
through the all-unity branch.

Let

\[
\mathscr S_{\rm non}(\mathcal P)
\]

be its finite set of non-all-unity leading products.

---

## 7. Choose the second arm with disjoint nontrivial spectrum

Now use as a second finite menu

\[
\boxed{
M_\tau=1
\quad\text{and}\quad
M_\tau=s
\;\;
(s\in\mathscr S_{\rm non}(\mathcal P)),
\qquad
\tau\ne\mathbf1.
}
\tag{17}
\]

The menu has \(O_k(1)\) bounded-degree proper conditions.

Checkpoint 14 retains another arm

\[
\mathcal Q
\]

with the same graph boundary such that:

1. no non-all-unity branch of \(\mathcal Q\) has product \(1\);
2. no non-all-unity branch product of \(\mathcal Q\) lies in
   \(\mathscr S_{\rm non}(\mathcal P)\).

Hence

\[
\boxed{
\mathscr S(\mathcal P)\cap\mathscr S(\mathcal Q)
=
\{1\},
}
\tag{18}
\]

and the common value \(1\) comes only from the all-unity branch on both
arms.

---

## 8. Also separate the all-unity voltages

Checkpoint 15 proves that the arm family realizes polynomially many exact
all-unity voltages.

When choosing \(\mathcal Q\), add one further proper level condition

\[
\boxed{
\mathcal V(\mathcal Q)
\ne
\mathcal V(\mathcal P).
}
\tag{19}
\]

This is one more bounded-degree hypersurface and costs nothing at fixed
\(k\).

Therefore the two selected arms satisfy both (18) and (19).

---

## 9. No identity branch on the closed theta traversal

Form

\[
\mathcal C
=
\mathcal P\cdot\mathcal Q^{-1}.
\]

Take any exact branch tuple on \(\mathcal C\).

For its total leading multiplier to equal \(1\), the path leading products
on \(\mathcal P\) and \(\mathcal Q\) must be equal.

By (18), the only possible common product is

\[
1,
\]

and it is realized only by the all-unity branch on each arm.

Thus every branch tuple containing at least one nontrivial edge branch has

\[
\boxed{
M(\mathcal C)\ne1.
}
\tag{20}
\]

For the sole all-unity tuple, checkpoint 15 and (19) give

\[
\boxed{
\mathcal V(\mathcal C)
=
\mathcal V(\mathcal P)-\mathcal V(\mathcal Q)
\ne0.
}
\tag{21}
\]

B04 checkpoint 10 then gives a nonzero \(W^{-2}\) return coefficient.

Hence the all-unity tuple is also nonidentity.

Therefore:

\[
\boxed{
\text{the exact theta return correspondence has no identity component.}
}
\tag{22}
\]

This is a structural growing-family conclusion, not a finite witness.

---

## 10. Scope and remaining quantitative interface

The proof above assumes the existing A05/B03 **root-private common-boundary
arm family with polynomial extension exponent**.

It removes every B04 identity mechanism after that family is available:

- all-unity voltage identity — removed by checkpoint 15;
- nontrivial leading-multiplier resonance — removed here.

The remaining scalar-eighth problem is therefore no longer local return
algebra.

The live quantitative interface is:

> transfer a polynomial fraction of the C08-selected row-normalized bad
> fixed-level mass into the root-private/properized common-boundary arm
> family required by B03/A05.

C05 checkpoint 13 already supplies a same-level superlinear row-rainbow
physical cycle seed.  The remaining loss is companion-root / selector
properization, not return-map identity.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
