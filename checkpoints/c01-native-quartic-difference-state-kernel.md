# C01 checkpoint — native A01 quartic is a dual-hyperbola operator on three-code difference states

**Status: PROVED exact operator-order rewrite. Scalar eighth remains OPEN.**

The all-row two-state full-frequency Gram is now controlled at
\(n^{-1+o(1)}\), but that does not by itself close A01's native quartic
dual-hyperbola expression.  The reason is exact: the native object acts on
the autocorrelation of the three-code measure, not on the measure itself.

This checkpoint writes the native first term in A01 equation (18) as an
explicit operator on **difference states** and identifies the precise place
where the two-state root-cap theorem cannot be inserted.

Let
\[
f(C,A,B)\ge0
\]
be the genuine first-prime three-code measure and define its additive
autorrelation
\[
\boxed{
b(c,a,b)
=
\sum_{C,A,B}
f(C,A,B)\,
f(C-c,A-a,B-b).
}
\tag{1}
\]

Then, with the same unnormalised Fourier convention as A01,
\[
\boxed{
\widehat b(\gamma,r,s)
=
|\widehat f(\gamma,r,s)|^2.
}
\tag{2}
\]

Therefore A01's quartic dual-hyperbola mass is a **quadratic** Gram form in
\(b\).

---

## 1. Parameterise the equal-product frequency pairs

Recall
\[
S_{\gamma,\kappa}
=
\sum_{\substack{r,s\ne0\\rs=\kappa}}
|\widehat f(\gamma,r,s)|^2.
\]

For every two frequency pairs with the same nonzero product there is a unique
\[
\lambda\in\mathbf F_p^\times
\]
such that
\[
(r',s')=(\lambda r,\lambda^{-1}s).
\]

Hence
\[
\sum_{\kappa\ne0}S_{\gamma,\kappa}^2
=
\sum_{r,s,\lambda\ne0}
\widehat b(\gamma,r,s)\,
\widehat b(\gamma,\lambda r,\lambda^{-1}s).
\tag{3}
\]

Thus the positive first term in A01 (18) is
\[
\boxed{
\mathcal Q_+
=
\frac1{p^3}
\sum_{\gamma}
\sum_{r,s,\lambda\ne0}
\widehat b(\gamma,r,s)\,
\widehat b(\gamma,\lambda r,\lambda^{-1}s).
}
\tag{4}
\]

No square root or positivity approximation has been made.

---

## 2. Exact physical-space expansion

Write
\[
d=(c,a,b),\qquad d'=(c',a',b').
\]

Expanding (4) and using
\[
\sum_{\gamma\in\mathbf F_p}e_p(-\gamma(c+c'))
=
p\,1_{c'=-c},
\tag{5}
\]
together with
\[
\sum_{r\ne0}e_p(-r(a+\lambda a'))
=
p\,1_{a+\lambda a'=0}-1,
\tag{6}
\]
and the analogous \(s\)-identity, gives
\[
\boxed{
\begin{aligned}
\mathcal Q_+
={}&
\sum_{\lambda\ne0}
\sum_{c'=-c}
b(d)b(d')
\Bigl[
1_{a+\lambda a'=0}\,
1_{b+\lambda^{-1}b'=0}\\
&\qquad
-\frac1p1_{a+\lambda a'=0}
-\frac1p1_{b+\lambda^{-1}b'=0}
+\frac1{p^2}
\Bigr].
\end{aligned}
}
\tag{7}
\]

This is the exact nonzero-axis inclusion/exclusion produced by the
restriction
\[
r,s\ne0.
\]

The first bracketed term is the genuine three-coordinate
difference-state Gram.  The next two terms are coordinate-axis
subtractions.  The last term is the joint zero-mode correction.

They must not be discarded when transferring an operator estimate.

---

## 3. Main difference-state relation

On the completely nonzero physical difference sector
\[
a,b,a',b'\ne0,
\]
the main relation in (7) is
\[
\boxed{
c'=-c,\qquad
a'=-\lambda^{-1}a,\qquad
b'=-\lambda b.
}
\tag{8}
\]

Multiplying the last two equations,
\[
\boxed{
a'b'=ab.
}
\tag{9}
\]

Conversely, if
\[
c'=-c,\qquad a'b'=ab\ne0,
\]
then there is exactly one
\[
\lambda=-a/a'=-b'/b
\]
satisfying (8).

Therefore after summing \(\lambda\), every pair of nonzero difference states
with the same split product is counted **once**, not \(p\) times:
\[
\boxed{
\sum_{\lambda\ne0}
1_{\text{(8)}}
=
1_{\{c'=-c,\ a'b'=ab\ne0\}}.
}
\tag{10}
\]

This is the physical-space meaning of the dual-hyperbola foliation.

---

## 4. Exact label energy

For
\[
w\ne0,
\]
define the pushed difference mass
\[
\boxed{
B(c,w)
=
\sum_{\substack{a,b\ne0\\ab=w}}
b(c,a,b).
}
\tag{11}
\]

Then the main nonzero-axis contribution in (7) is exactly
\[
\boxed{
\sum_{c\in\mathbf F_p}
\sum_{w\ne0}
B(c,w)\,B(-c,w).
}
\tag{12}
\]

Up to the orientation convention \(c\mapsto-c\), this is precisely the
physical energy of the A01 joint label
\[
(\Delta C,\Delta A\,\Delta B).
\]

Thus no hidden first-prime factor remains in the main frequency
parameterisation.  The difficulty is entirely the size/structure of the
autocorrelation pushforward \(B\).

---

## 5. Physical four-state expansion

Equation (1) shows that one difference-state atom is an ordered pair of
physical conditional records:
\[
d=q_0-q_1
\]
at the code level.

A product
\[
b(d)b(d')
\]
therefore contains four physical states
\[
(q_0,q_1,q_2,q_3).
\]

The \(\gamma\)-orthogonality in (5) imposes only
\[
\boxed{
C(q_0)-C(q_1)
=
-\bigl(C(q_2)-C(q_3)\bigr).
}
\tag{13}
\]

It does **not** impose equality of the four absolute pair scores.

Likewise the two nonzero potential constraints are scaled equalities of
**differences**
\[
A(q_0)-A(q_1)
=
-\lambda\bigl(A(q_2)-A(q_3)\bigr),
\tag{14}
\]
\[
B(q_0)-B(q_1)
=
-\lambda^{-1}\bigl(B(q_2)-B(q_3)\bigr).
\tag{15}
\]

This is the exact quartet typing missing from a naive application of the
two-state full-frequency Gram theorem.

---

## 6. Why the two-state root-cap theorem does not tensor for free

The two-state all-row theorem fixes one input state and obtains absolute
pair-score identities
\[
T(U_1)=T(V_1)=C.
\]

That absolute \(C\) allows one physical output root to determine its score
companion up to constant degree and then uses the fixed-\((T,\Phi)\)
pair-code.

In (13)--(15), fixing three of the four physical states leaves only a
**difference** of the fourth code relative to another variable state unless
that other state has also been fixed.

Thus one cannot replace (13) by four copies of one absolute score equation.

Equivalently, the analysis map
\[
f\longmapsto b=f*\widetilde f
\]
duplicates one physical record into all of its code differences before the
dual-hyperbola operator acts.

Its norm/energy is precisely the original autocorrelation problem.

A bounded fibre after one difference state is fully formed does not bound
this vertex-to-difference copy map.

---

## 7. What remains available at the difference-state level

The three-code map itself has physical fibre at most \(36\).  Therefore:

> Fix one physical record \(q_0\) and one complete difference code
> \[
> d=(c,a,b).
> \]
> Then the partner code
> \[
> \operatorname{code}(q_1)
> =
> \operatorname{code}(q_0)-d
> \]
> is fixed, so there are at most \(36\) physical choices for \(q_1\).

Hence the record-to-difference incidence has
\[
\boxed{
\deg(q_0,d)\le36
}
\tag{16}
\]
once both the record and the full difference are specified.

This is a legitimate local fibre, but it does not bound how many different
\(d\)'s one record can generate.

That latter replication is exactly what the critical-book / matching-cover
inverse now detects.

---

## 8. Norm budget inherited from f

The autocorrelation still has the safe Young bound
\[
\boxed{
\|b\|_2
\le
\|f\|_1\|f\|_2.
}
\tag{17}
\]

Using A01's genuine code-fibre estimate,
\[
\|f\|_1\le1,
\qquad
\|f\|_2^2
\le
\frac{36p}{n^4},
\]
so
\[
\boxed{
\|b\|_2^2
\le
\frac{36p}{n^4}.
}
\tag{18}
\]

At
\[
p=n^{2+o(1)},
\]
this is
\[
n^{-2+o(1)}.
\]

The inequality is sharp for highly translation-coherent measures, so it
cannot by itself close (12).  Near-saturation must be converted to physical
book/rooted structure, exactly as in the current P0-A stability branch.

---

## 9. Correct successor

The scalar/A01 residual should now be treated as:

\[
\boxed{
f
\longrightarrow
b=f*\widetilde f
\longrightarrow
B(\Delta C,\Delta A\Delta B)
\longrightarrow
\ell^2\text{ energy}.
}
\]

The two-state all-row Gram theorem controls a different, simpler operator
and should remain closed.

For the native quartet, the next useful theorem must control the first
non-isometric arrow
\[
f\mapsto b
\]
on the near-critical physical carrier.

The latest fixed-center critical-book theorem gives the right inverse:
near-saturation forces a huge family with one physical center and many
outer walks.  On such a book, (16) converts full code-difference
multiplicity into actual outer-record multiplicity with only a constant
loss.

This is the correct place to apply the clean-core/rooted split and the exact
B04 full-correspondence / unit-germ colours.

No global STATUS/HANDOFF edit is made.
