# C01 checkpoint — averaged nonquadratic rooted-Paley S4 has an atom-scale weighted bound

**Status: PROVED averaged-character fourth-trace theorem on every rooted native hyperbola. Scalar eighth remains OPEN at the cross-rooted-cell synthesis step.**

Fix one rooted native product cell
\[
(q_\ast,\tau,c),\qquad c\ne0.
\]
Its physical targets are parameterized, up to \(M^{o(1)}\) full-code multiplicity, by
\[
a=A(r)-A(q_\ast)\in\mathbf F_p^\times,
\]
with
\[
B(r)-B(q_\ast)=c/a.
\]

For two distinct petal parameters \(a,b\), the same physical nonprincipal character induces, up to diagonal vertex gauges and one global scalar,
\[
K_\chi(a,b)=\chi^2(b-a),
\qquad K_\chi(a,a)=0.
\]

The earlier single-character theorem gives
\[
\|K_\chi\|\le\min\{|E|,\sqrt p\}
\]
for \(\chi^2\ne1\), which has no gain on sparse physical fans.

Averaging over the **already-present character family** is much stronger.

Let \(E\subset\mathbf F_p^\times\), let \(u_a\ge0\), and define
\[
M_\chi(a,b)
=
1_{a\ne b}\sqrt{u_au_b}\,\chi^2(b-a).
\tag{1}
\]

Put
\[
U=\sum_{a\in E}u_a,\qquad
U_2=\sum_{a\in E}u_a^2,\qquad
\beta=\max_{a\in E}u_a.
\]

Then
\[
\boxed{
\frac1{p-3}
\sum_{\substack{\chi\\ \chi^2\ne1}}
\|M_\chi\|_{S_4}^4
\ll
U_2U^2+\beta U^3
\ll
\beta U^3.
}
\tag{2}
\]

In particular, on the genuine rooted physical fan, one fixed petal parameter \(a\) fixes the full native three-code and therefore has only \(M^{o(1)}\) physical records. With the true conditional vertex mass cap \(n^{-2}\),
\[
\boxed{\beta\le n^{-2+o(1)}.}
\tag{3}
\]
Hence
\[
\boxed{
\mathbb E_{\chi:\chi^2\ne1}
\|M_\chi\|_{S_4}^4
\ll
n^{-2+o(1)}U^3.
}
\tag{4}
\]

This gains the full atom factor even when
\[
|E|\ll\sqrt p.
\]

The unique quadratic character remains a rank-one local exception, but it is only one character. On the original A01 first-prime scale \(p=n^{2+o(1)}\), its contribution to a normalized full-character average carries the explicit factor \(1/(p-1)=n^{-2+o(1)}\). Thus it should be separated, not absorbed into the nonquadratic trace.

---

## 1. Exact S4 expansion

Expand
\[
\|M_\chi\|_{S_4}^4
=
\operatorname{tr}\bigl((M_\chi M_\chi^\ast)^2\bigr).
\]

This is
\[
\sum_{a,c\in E}\sum_{b,d\in E}
u_au_cu_bu_d\,
\chi^2\!\left(
\frac{(b-a)(d-c)}
{(b-c)(d-a)}
\right),
\tag{5}
\]
with the convention that a term vanishes whenever one displayed difference is zero.

Write
\[
R(a,c;b,d)
=
\frac{(b-a)(d-c)}
{(b-c)(d-a)}
\in\mathbf F_p^\times.
\]

Average first over all multiplicative characters. Since
\[
\chi^2(R)=\chi(R^2),
\]
orthogonality gives
\[
\frac1{p-1}\sum_\chi\chi^2(R)
=
1_{\{R^2=1\}}
=
1_{\{R=1\text{ or }R=-1\}}.
\tag{6}
\]

Therefore
\[
\boxed{
\frac1{p-1}\sum_\chi
\|M_\chi\|_{S_4}^4
=
\sum_{\substack{a,c,b,d\in E\\
R(a,c;b,d)=\pm1}}
u_au_cu_bu_d.
}
\tag{7}
\]

No Weil bound is used.

---

## 2. The R=1 solutions are only the two diagonals

The equation
\[
(b-a)(d-c)=(b-c)(d-a)
\]
simplifies exactly to
\[
\boxed{(a-c)(b-d)=0.}
\tag{8}
\]

Thus every valid \(R=1\) quadruple lies on
\[
a=c
\quad\text{or}\quad
b=d.
\]

The weighted contribution is at most
\[
\sum_a u_a^2
\left(\sum_bu_b\right)
\left(\sum_du_d\right)
+
\sum_bu_b^2
\left(\sum_au_a\right)
\left(\sum_cu_c\right).
\]

Hence
\[
\boxed{
\mathcal T_{+}
\le
2U_2U^2.
}
\tag{9}
\]

---

## 3. The R=-1 equation has one closing point

The equation
\[
(b-a)(d-c)=-(b-c)(d-a)
\]
is linear in \(d\):
\[
(2b-a-c)d
=
b(a+c)-2ac.
\tag{10}
\]

Fix \(a,c,b\).

If
\[
2b-a-c\ne0,
\]
there is exactly one possible field value
\[
d=
\frac{b(a+c)-2ac}{2b-a-c}.
\tag{11}
\]

If
\[
2b-a-c=0,
\]
the right side of (10) becomes
\[
\frac{(a-c)^2}{2}.
\]
It can vanish only when \(a=c\), which then forces \(b=a\), a forbidden zero-difference term.

Therefore every valid triple \((a,c,b)\) has at most one \(R=-1\) closing value \(d\).

Using
\[
u_d\le\beta,
\]
\[
\boxed{
\mathcal T_{-}
\le
\beta
\left(\sum_au_a\right)
\left(\sum_cu_c\right)
\left(\sum_bu_b\right)
=
\beta U^3.
}
\tag{12}
\]

---

## 4. Remove the principal and quadratic characters

Equations (7), (9), (12) give
\[
\frac1{p-1}\sum_\chi\|M_\chi\|_{S_4}^4
\le
2U_2U^2+\beta U^3.
\tag{13}
\]

Every summand
\[
\|M_\chi\|_{S_4}^4
\]
is nonnegative.

Therefore deleting the two characters with
\[
\chi^2=1
\]
can only decrease the numerator. After renormalizing by \(p-3\),
\[
\frac1{p-3}
\sum_{\chi^2\ne1}\|M_\chi\|_{S_4}^4
\le
\frac{p-1}{p-3}
\left(
2U_2U^2+\beta U^3
\right).
\tag{14}
\]

Since
\[
U_2\le\beta U,
\]
\[
\boxed{
\frac1{p-3}
\sum_{\chi^2\ne1}\|M_\chi\|_{S_4}^4
\le
(3+o(1))\beta U^3.
}
\tag{15}
\]

This proves (2).

---

## 5. Physical rooted-hyperbola insertion

For one rooted native cell, fixing \(a\) fixes
\[
(C,A,B)
=
(C_\ast+\tau,\ A_\ast+a,\ B_\ast+c/a).
\]

The established A01 three-code theorem gives only
\[
M^{o(1)}
\]
physical targets over one prescribed \(a\).

Each true target vertex has mass at most
\[
n^{-2}.
\]

Hence the total physical mass in one \(a\)-fibre is
\[
u_a\le n^{-2+o(1)}.
\]

Substituting into (15) gives (4).

This uses no assumption on
\[
|E|.
\]
In particular it is effective on the sparse \(n^\delta\)-petal fans where the pointwise Gauss norm \(\sqrt p\) is useless.

---

## 6. Quadratic exception in the full character average

For the unique nonprincipal quadratic character \(\chi_2\),
\[
\chi_2^2=1,
\]
so after vertex gauges the rooted kernel is
\[
J-I.
\]

Thus no local operator saving is available.

However, in the normalized full multiplicative-character average, this is one character among \(p-1\):
\[
\frac1{p-1}
\|M_{\chi_2}\|_{S_4}^4.
\]

The crude positive bound
\[
\|M_{\chi_2}\|_{S_4}^4
\le U^4
\]
therefore gives
\[
\boxed{
\frac1{p-1}\|M_{\chi_2}\|_{S_4}^4
\le
p^{-1+o(1)}U^4.
}
\tag{16}
\]

On the original A01 first-prime scale
\[
p=n^{2+o(1)},
\]
this is already
\[
n^{-2+o(1)}U^4.
\]

So the quadratic rooted exception is compatible with target scale after the genuine character normalization is retained.

---

## 7. What remains

The theorem is **rooted-cell local**.

The full centered native operator contains many source centers and many \((\tau,c)\)-cells. Their matrices are not an orthogonal direct sum before the global TT* trace.

Thus one may not simply sum (4) over rooted cells and claim scalar closure.

The next problem is sharply reduced:

> construct a character-preserving decomposition or HBL inequality which inserts the rooted-cell averaged S4 bound before different centers / native cells are coherently synthesized.

Equivalently, identify the first cross-rooted-cell term in the global S4 trace that is not controlled by the \(R=\pm1\) calculation above.

This is now an aggregation problem, not a sparse-Paley problem.

No global STATUS.md / HANDOFF.md edit is made.
