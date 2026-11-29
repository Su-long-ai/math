# From the fixed ordinary-defect proof to the shifted cubic sixth-moment barrier

This note reconstructs why the recovered fixed-\(h\) theorem (\`b056\`) works and why summing it over \(h\) loses the key information.

## 1. Triple coordinates

For an ordered triple \(x=(x_1,x_2,x_3)\in A^3\), define
\[
S(x)=x_1+x_2+x_3,
\qquad
V(x)=x_1^3+x_2^3+x_3^3.
\]

Let
\[
R(s,v)
=
\#\{x\in A^3:S(x)=s,\ V(x)=v\}.
\]

For fixed \((s,v)\), the identity
\[
s^3-v=3(x_1+x_2)(x_1+x_3)(x_2+x_3)
\]
gives the standard divisor-type bound
\[
R(s,v)\ll_\eta M^\eta
\]
away from the zero/degenerate factors already separated in the Goldbach proof.

## 2. Why fixed ordinary defect is easy

Fix two of the eight endpoints, say \(x_4,y_4\). Put
\[
L=y_4^3-x_4^3.
\]

If the whole ordinary defect
\[
H_{\rm total}
=
(x_1+\cdots+x_4)-(y_1+\cdots+y_4)
\]
is also fixed, then the remaining two triples satisfy
\[
V(x)-V(y)=L
\]
and
\[
S(x)-S(y)=H,
\qquad
H=H_{\rm total}-(x_4-y_4).
\]

Thus their number is
\[
N(L,H)
=
\sum_{s,v}
R(s,v)R(s-H,v-L).
\]

Using
\[
\max_{s,v}R(s,v)\ll_\eta M^\eta
\]
and
\[
\sum_{s,v}R(s,v)=|A|^3,
\]
one gets
\[
N(L,H)\ll_\eta M^\eta |A|^3.
\]

There are \(|A|^2\) choices for \(x_4,y_4\), so a fixed whole defect slice is
\[
\ll_\eta M^\eta |A|^5.
\]

This is the recovered content of the successful fixed-\(h\) route.

## 3. What happens when \(h\) is summed out

Now sum over all ordinary defects \(H\). The linear equation disappears:
\[
\sum_H N(L,H)
=
\sum_{v}
r_3(v)r_3(v-L),
\]
where
\[
r_3(v)
=
\sum_sR(s,v)
=
\#\{(a,b,c)\in A^3:a^3+b^3+c^3=v\}.
\]

Equivalently,
\[
\sum_H N(L,H)
=
\#\left\{
\begin{array}{l}
a_1,a_2,a_3,b_1,b_2,b_3\in A:\\[2mm]
a_1^3+a_2^3+a_3^3
-
b_1^3-b_2^3-b_3^3=L
\end{array}
\right\}.
\tag{1}
\]

In our eight-variable application,
\[
L=y_4^3-x_4^3,
\]
and the all-distinct residual gives \(L\ne0\).

Therefore the true global obstruction after the fixed-\(h\) proof is a **nonzero shifted cubic sixth-moment correlation**.

## 4. The exact dream estimate

If one could prove, uniformly for the relevant nonzero shifts \(L\),
\[
\boxed{
\sum_v r_3(v)r_3(v-L)
\ll_\eta M^\eta |A|^3,
}
\tag{2}
\]
then multiplying by the \(|A|^2\) choices of \(x_4,y_4\) would immediately give
\[
T_{\rm nd}(A)
\ll_\eta M^\eta |A|^5.
\]

So (2) is a clean standalone sufficient lemma.

## 5. Why (2) should not be assumed for free

For the full interval, a sharp sixth moment for classical cubic Weyl sums is a genuinely difficult analytic-number-theory problem; classical unconditional technology does not simply hand over the expected-order \(M^{3+\eta}\) bound in the generality needed here.

For arbitrary sparse \(A\), (2) is stronger still.

Hence the Goldbach proof must exploit the extra nondegeneracy inherited from the original eight variables:

- all eight endpoints distinct;
- cross-side pair-sum inequalities;
- cross-side square-sum inequalities;
- the target-miss/resultant condition;
- the full-length chord reduction from \`CubicShortIntervalRigidity\`.

Those conditions are exactly what disappears if (1) is replaced by a generic cubic sixth moment.

## 6. Relation to the four-point resultant invariant

For a two-pair block \((a,b;c,d)\), the exact identity
\[
h^4+3q^2-4h\ell
=
12(a-c)(a-d)(b-c)(b-d)
\]
shows how the lower ordinary/square moments interact with the cubic defect.

Thus a realistic route to (2) is not to prove a generic shifted sixth moment. Instead:

1. retain the lower-moment defects through the Cauchy/square-sieve steps;
2. convert high shifted-sixth correlation into many structured chord configurations;
3. use the nonzero resultant and full-length hypotheses to force expansion / divisor sparsity.

This is precisely where the Lai--Wu 2026 chord machinery is potentially useful.
