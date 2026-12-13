# A bounded-height multiplicative walk inequality without a curve assumption

Write \(L=M^{o(1)}\) for divisor costs, with polynomial height exponents
fixed. This supplies a self-contained alternative to the circle
hypercontractivity invocation in
[the scale walk](../notes/support-astra63-dependent-ninth-fibre-cubic-tensors.md#6-an-isolated-top-ruler-and-three-linked-leaf-heads).
It also allows an arbitrary low-collision colouring of the actual root
set, not necessarily a rational function. It does **not** construct the
needed endpoint factorization.

## 1. Elementary fourth power

On the group of nonzero signed rationals, write \(\chi\) for a Haar
random multiplicative character (one independent uniform circle
variable per occurring prime, and a random sign character).
For a finite table \((a_x)\) supported on reduced rationals with
numerators and denominators of absolute value \(\le M^B\), fixed
\(B\), and any fixed finite \(p\ge2\),
\[
              \left\|\sum_x a_x\chi(x)\right\|_{p}
                     \le L\left(\sum_x |a_x|^2\right)^{1/2}.       \tag{1}
\]
For the fourth power the exact sum is
\(\sum_k|\sum_{xy=k}a_xa_y|^2\).
Write \(x=A/B_1,\ y=C/D\) in lowest terms, with positive denominators;
put \(u=\gcd(A,D), v=\gcd(C,B_1)\). Then
\[
              A=ua,\quad B_1=vb,\quad C=vc,\quad D=ud.
\]
Here \(ac/(bd)\) is already the reduced product: the original
fractions were reduced and both cross gcds have been removed.
Thus for each \(k\) there are only \(L\) choices of the four signed
residual factors \(a,b,c,d\). Fix one choice. Both \(x\) and \(y\)
individually determine the ordered pair \(u,v\), since the original
fractions are reduced. Cauchy therefore bounds the squared contribution
of this choice by \(S(a,b)S(c,d)\), where
\[
       S(a,b)=\sum_{x=A/B_1:\ a\mid A,\ b\mid B_1}|a_x|^2 .
\]
Using Cauchy on the \(L\) choices and summing over \(k\), each quadruple
of residual factors corresponds to only one \(k\). This gives at most
\(L(\sum_{a,b}S(a,b))^2\le L(\sum_x|a_x|^2)^2\) by divisors once more.
For \(p=8,16,\ldots\) apply the lower-exponent inequality to the square
of the polynomial, after grouping its coefficients by product. Heights
are still fixed polynomial powers and the \(L^2\) norm of the square is
the square of the original \(L^4\) norm. This proves (1) by induction
and monotonicity. No high-dimensional analytic inequality is needed.
The stronger pointwise, all-but-one assertion for
[rational functions](../notes/support-astra63-rational-variable-scale-receiver.md)
is separate; (1) alone suffices for the graph.

## 2. Arbitrary multiplicative gauges

Let a graph have \(q\) left labels \(H\) and \(v\) right labels \(K\),
distinct actual integers on their respective shores, with edges of
colour \(x\) satisfying
\[
          K=H-g(x),\qquad \alpha_H Z_K=V(x)
\]
for an arbitrary integral score and nonzero rational readings of
polynomial height. Let \(m_y\) count the colours in the palette
with \(V(x)=y\), not the number of their occurrences on edges.
Allow at most one edge per left label and colour. If \(I\) is the
number of edges, then
\[
                    I^2\le L q v\sum_y m_y^2 .                    \tag{2}
\]
Indeed consider the finite double sum over left and right labels
and all colours, testing both identities by orthogonality in \(\theta\)
and \(\chi\). This counts all compatible triples, hence at least \(I\).
For fixed \(\theta\), apply Hölder with exponents \(4,4,2\) to the
two endpoint polynomials and the colour polynomial. By (1) the first
two norms are bounded by \(L\) times their \(L^2(d\chi)\) norms,
even if endpoint readings repeat. The third norm, of
\(\sum_x e(-\theta g(x))\overline{\chi(V(x))}\), is bounded by
\((\sum_y m_y^2)^{1/2}\) by the triangle inequality within each
colour class. Cauchy in \(\theta\) pays \(\sqrt{qv}\) for the two
remaining endpoint norms: their squared averages are \(q,v\)
by distinct **integer** scores. If only \(\alpha_H,V(x)\) have
specified height, ignore isolated vertices and deduce polynomial
height of the \(Z_K\)'s from incident edges. This proves (2).
The same argument handles arbitrary complex endpoint coefficients
with their actual \(\ell^2\) norms and a weighted palette.

In particular, with at most \(b\) colours per reading on a palette
of size \(n\), \(I\le L\sqrt{bnqv}\). This includes the translated,
fractional linear and bounded-degree nonconstant rational readings
where \(b=O(1)\) after deleting zeros and poles. No control over an
arbitrary choice of a different \(V\) at every left endpoint is implied.
The rational heights, bounded collisions, and factorization on the
actual incidence graph are essential hypotheses of this argument.

## 3. Direct on the original moment, with no geometric hypothesis

In the true signed four-score convention let \(r_H\) count all four-slot
words, \(r'_K\) the three slots remaining after deleting one fixed head,
and \(g(x)\) that slot's signed score. Write \(T=T_8\).
Give **each** true \(H\) and \(K\) arbitrary lists of at most \(J,U\)
nonzero rational readings of polynomial height. Also prescribe each
root \(x\) a list of possible \(V\)'s of polynomial height; let \(m_y\)
be the number of roots whose list includes \(y\).
A word is captured if some choices satisfy \(\alpha_H Z_K=V(x)\).
If \(B\) is the sum of \(r_H\) over these words (so all words have
mass \(T\)), then
\[
   B^2\le L JU \, T T_6\sum_y m_y^2
       \le L JU\, n T^{3/2}\sum_y m_y^2.                            \tag{3}
\]
In fact count all witnessing triples as before with weights
\(r_H,r'_K,1\). In the endpoint \(L^2\) calculations **pairs**
\((H,\alpha_H),(K,Z_K)\) are distinct after deduplicating each list.
This costs at most \(J\sum r_H^2=JT\) and
\(U\sum(r'_K)^2=UT_6\). The standard cubic difference-divisor
bound gives \(T_4\le Ln^2\), so \(T_6\le\sqrt{T_4T}\le Ln\sqrt T\).
This proves (3). With one bounded-multiplicity colour per root and
\(T\ge n^{5+\delta}\) it gives
\(B/T\le L\sqrt{JU}\,n^{-(1+\delta)/4}\), **even when \(\delta=0\)**.
Per-word masks or signed weights of modulus at most one cannot defeat
this absolute count. This is a veto, not a construction of such a
factorization. Arbitrary coefficient height, an additive rather than
multiplicative potential, or an unbudgeted independent assignment
\(V_H(x)\) would each require separate arguments.

For a second elementary proof of (1) by complete cross-gcd extraction
instead of doubling the exponent, see
[the even-moment argument](../notes/support-astra63-rational-variable-scale-receiver.md#2-an-elementary-weighted-even-moment-bound-for-rationals).

## 4. Whole bin, including one unchanged old mark

Split the four slots as two ordered pairs \(B,C\), in any manner.
Write \(g_B,g_C\) for their true integer scores with fixed signs.
Let \(V(B)\) be an arbitrary nonzero rational reading, and \(Z(C)\)
any such reading, both of polynomial height. Require a collision
bound only for \(V\):
\[
 E_V=\#\{B,B':V(B)=V(B')\}.
\]
Assign each word any additional label \(t=t(B,C)\), such as the
original binary mark modulo the already chosen \(p\), which can
cut across the two pairs. If \(m_{H,t,z}\) counts words of actual
score \(H\), label \(t\), and product \(z=V(B)Z(C)\), then
\[
              \sum_{H,t,z}m_{H,t,z}^2
                       \le L E_V T_4 \le L n^2 E_V .               \tag{4}
\]
Indeed erase the refinement \(t\), which only increases the square
sum. By orthogonality the result integrates
\[
 \left|\sum_B e(\theta g_B(B))\chi(V(B))\right|^2
 \left|\sum_C e(\theta g_C(C))\chi(Z(C))\right|^2 .
\]
At each fixed angle apply Cauchy in \(\chi\) and (1) to the two
polynomials. The first squared norm is at most \(E_V\) by grouping
readings; the second, integrated over \(\theta\), is at most \(T_4\)
since it requires equality of the two true complementary binary
scores in addition to equality of readings. No geometric input
or regularity of \(Z\) is needed.

Thus on the same actual matched stock \(W=\sum_{H,t}m_{H,t}^2\),
where \(m_{H,t}=\sum_z m_{H,t,z}\), a list of at most \(J\) products
chosen **independently per source**, after seeing that source but
before the target, catches at most
\[
                     L\sqrt{JW n^2 E_V}                           \tag{5}
\]
matched records. In each row the target count per source is at most
\(\sqrt{J\sum_z m_{H,t,z}^2}\); multiply by \(m_{H,t}\) and sum.
These are absolute counts, also pricing arbitrary signed subcounts.
For \(E_V\le Ln^2,\ W\ge T/p,\ p\asymp n,\ T\ge n^{5+\delta}\),
the relative cost is at most \(L\sqrt J\,n^{-\delta/2}\).
For example take an injective encoding of the first pair, or its
nonzero true binary sum, deleting the zero-sum pairs when needed.
The product functions themselves must be fixed across sources:
(5) is not valid by this proof for an arbitrary replacement of the
two factor tables per source. Neither a true third-intersection
parameter nor its residue automatically supplies this product form.
