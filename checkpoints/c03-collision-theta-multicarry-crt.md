# C03 checkpoint 14 — collision-biased theta is automatically nonzero-score and multi-carry

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED structural amplification of checkpoint 13. Scalar eighth remains OPEN.

Checkpoint 13 converts a positive same-\((p,t)\) collision energy
\[
\mathfrak E\ge n^{1+\eta-o(1)}
\]
into a collision-size-biased bipartite edge measure whose total scaled weight is
\[
B=n^{2+o(1)}\mathfrak E
\]
and whose total weighted two-star mass is at least
\[
B^2/N,
\qquad N\le n^2.
\]

This checkpoint shows that the resulting polynomial theta may be chosen on a **nonzero exact outer-score difference**, and then automatically carries polynomially many **distinct exact carries**.

On the standard heavy-deletion branch, the same-prime arms are in fact negligible, so the theta is predominantly a **two-distinct-prime multi-carry theta**.

## 1. Setup

Use the checkpoint-13 scaled collision-biased edge weights
\[
0\le b_{UV}\le n^{o(1)},
\]
with
\[
B=\sum_{U,V}b_{UV}
=
n^{2+o(1)}\mathfrak E.
\]

For outer pair vertices \(U_0,U_1\), write
\[
\Theta(U_0,U_1)
=
\sum_V b_{U_0V}b_{U_1V}.
\]

After splitting bounded/subpower physical multiplicities into colours we may take the pointwise cap \(b_{UV}\le1\); restoring the colours costs only \(n^{o(1)}\).

The exact two-star identity gives
\[
\sum_{U_0,U_1}\Theta(U_0,U_1)
=
\sum_Vd(V)^2
\ge
\frac{B^2}{N}.
\tag{1}
\]

If
\[
\mathfrak E\ge n^{1+\eta-o(1)},
\]
then
\[
\boxed{
\frac{B^2}{N}
\ge
n^{4+2\eta-o(1)}.
}
\tag{2}
\]

## 2. Equal outer pair-score pairs are negligible

Let
\[
T(U)=P(u_1)+P(u_2)
\]
be the positive cubic pair score.

The positive cubic two-sum theorem gives uniformly
\[
\boxed{
\#\{U_1:T(U_1)=T(U_0)\}
\le M^{o(1)}.
}
\tag{3}
\]

There are at most \(N\le n^2\) choices of \(U_0\). Hence the number of ordered outer pairs with
\[
T(U_0)=T(U_1)
\]
is at most
\[
n^{2+o(1)}.
\tag{4}
\]

For every fixed outer pair,
\[
\Theta(U_0,U_1)
\le
\#\{V\}
\le
N
\le n^2
\tag{5}
\]
under the unit edge cap.

Therefore the total contribution of the equal-score outer diagonal is
\[
\boxed{
\sum_{\substack{U_0,U_1\\T(U_0)=T(U_1)}}
\Theta(U_0,U_1)
\le
n^{4+o(1)}.
}
\tag{6}
\]

Comparing with (2), for fixed \(\eta>0\) this is negligible.

Thus the supercritical two-star mass contains
\[
n^{4+2\eta-o(1)}
\]
weight on outer pairs satisfying
\[
\boxed{
\Delta:=T(U_0)-T(U_1)\ne0.
}
\tag{7}
\]

Averaging over at most \(N^2\le n^4\) ordered outer pairs gives one such pair with
\[
\boxed{
\Theta(U_0,U_1)
\ge
n^{2\eta-o(1)}.
}
\tag{8}
\]

## 3. Exact carry translation on every common-neighbour arm

Fix the pair from (8).

For a common inner pair vertex \(V\), the two physical transitions have exact levels
\[
t_0(V)=T(U_0)-T(V),
\]
\[
t_1(V)=T(U_1)-T(V).
\]

Subtract:
\[
\boxed{
t_0(V)-t_1(V)
=
T(U_0)-T(U_1)
=
\Delta.
}
\tag{9}
\]

Thus the entire theta lies on one exact nonzero carry-translation diagonal:
\[
\boxed{
t_1=t_0-\Delta.
}
\tag{10}
\]

This is an integer identity, not merely a congruence.

Every arm retains the original genuine cells
\[
c_0(V)=(p_0(V),t_0(V)),
\qquad
c_1(V)=(p_1(V),t_1(V)).
\]

## 4. One exact carry has only subpower many common neighbours

Fix one integer value
\[
t_0=t.
\]

Then
\[
T(V)=T(U_0)-t
\tag{11}
\]
is fixed.

The positive cubic two-sum fibre theorem gives
\[
\boxed{
\#\{V:T(V)=T(U_0)-t\}
\le
M^{o(1)}.
}
\tag{12}
\]

All physical role/core restrictions only thin this set.

Therefore the support of one exact \(t_0\)-slice inside the theta is \(M^{o(1)}\).

Since every summand of \(\Theta\) is at most \(1\), equation (8) implies at least
\[
n^{2\eta-o(1)}
\]
common-neighbour support points. By (12), they realize
\[
\boxed{
\#\{t_0(V)\}
\ge
n^{2\eta-o(1)}.
}
\tag{13}
\]

By (10), the same is true for the second carries \(t_1(V)\).

Hence the collision-energy theta is automatically a **polynomial multi-carry theta**.

## 5. Exact CRT code on each arm

The genuine first primes satisfy
\[
p_0(V)\mid t_0(V),
\qquad
p_1(V)\mid t_1(V)=t_0(V)-\Delta.
\tag{14}
\]

Thus every arm obeys
\[
\boxed{
t_0\equiv0\pmod{p_0},
\qquad
t_0\equiv\Delta\pmod{p_1}.
}
\tag{15}
\]

If
\[
p_0\ne p_1,
\]
there is one residue
\[
r_{\Delta}(p_0,p_1)\pmod{p_0p_1}
\]
with the two congruences, and
\[
\boxed{
t_0
=
r_{\Delta}(p_0,p_1)
+
p_0p_1\,Q
}
\tag{16}
\]
for an exact integer quotient \(Q\).

For fixed
\[
(p_0,p_1,Q)
\]
the exact \(t_0\) is fixed, so by (12) the physical common-neighbour fibre is
\[
\boxed{M^{o(1)}.}
\tag{17}
\]

Thus the polynomial theta also has polynomial spread in the exact CRT code
\[
(p_0,p_1,Q)
\]
unless it lies in the same-prime branch.

## 6. Same-prime arms have a strong heavy-deletion bound

Now assume the standard one-prime heavy-deletion setup:

- each retained physical atom has base weight
  \[
  \lambda_e\le n^{-2};
  \]
- for one prime, total positive atom mass is at most \(1\);
- each retained exact carry contains at most \(L\) actual four-root records.

Then
\[
\boxed{
m_{p,t}\le \frac{L}{n^2}.
}
\tag{18}
\]

For one edge in cell \((p,t)\), the collision-biased scaled weight satisfies
\[
b_{UV}
=
n^2m_{p,t}\lambda_e
\le
m_{p,t}
\tag{19}
\]
up to the harmless bounded physical multiplicity.

Fix the nonzero outer-score difference \(\Delta\).

If an arm has the same genuine prime on both sides,
\[
p_0=p_1=p,
\]
then from (14)
\[
\boxed{
p\mid\Delta.
}
\tag{20}
\]

Because \(\Delta\ne0\) has polynomial height, only
\[
O_P(1)
\]
first-range primes divide it.

For one such \(p\), fix \(t=t_0\). Equation (11) gives only \(M^{o(1)}\) possible inner pair vertices \(V\). Hence the same-prime contribution at that \(t\) is
\[
\ll
M^{o(1)}
m_{p,t}m_{p,t-\Delta}.
\]

Summing in \(t\),
\[
\begin{aligned}
\Theta_{p,p}(U_0,U_1)
&\ll
M^{o(1)}
\sum_t
m_{p,t}m_{p,t-\Delta}\\
&\le
M^{o(1)}
\|m_p\|_\infty
\sum_t m_{p,t}\\
&\le
\boxed{
M^{o(1)}\frac{L}{n^2}.
}
\end{aligned}
\tag{21}
\]

Summing over the \(O_P(1)\) possible common primes,
\[
\boxed{
\Theta_{\rm same\ prime}(U_0,U_1)
\ll
M^{o(1)}\frac{L}{n^2}.
}
\tag{22}
\]

This is a genuine weighted bound on the extracted theta.

## 7. Distinct-prime theta on the useful heavy-deletion scale

If the heavy-deletion threshold satisfies
\[
\boxed{
L\le n^{2-\kappa}
}
\tag{23}
\]
for some fixed \(\kappa>0\), then
\[
\Theta_{\rm same\ prime}
\le
n^{-\kappa+o(1)}.
\]

Against the polynomial lower (8),
\[
\Theta(U_0,U_1)
\ge
n^{2\eta-o(1)},
\]
the same-prime branch is negligible.

Therefore a power-scale subtheta satisfies
\[
\boxed{
p_0(V)\ne p_1(V)
}
\tag{24}
\]
on every retained arm, and still has
\[
n^{2\eta-o(1)}
\]
weighted/common-neighbour scale.

The one-prime inverse allows one to choose a fixed small excess parameter below any genuine scalar excess; on those useful upper-band heavy-deletion thresholds \(L\) is fixed-power below \(n^2\), so (23) is the relevant regime.

## 8. Structural output

The collision-energy bridge has now produced the following object:

- two fixed distinct outer pair vertices \(U_0,U_1\);
- nonzero fixed exact score difference
  \[
  \Delta=T(U_0)-T(U_1);
  \]
- polynomially many common inner pair vertices \(V\);
- polynomially many distinct exact carries \(t_0\);
- paired carries
  \[
  t_1=t_0-\Delta;
  \]
- on the standard heavy-deletion scale, two distinct genuine first primes
  \[
  p_0\ne p_1
  \]
  on almost all weighted mass;
- exact CRT code
  \[
  t_0=r_\Delta(p_0,p_1)+p_0p_1Q
  \]
  with \(M^{o(1)}\) physical fibre.

This is substantially more rigid than an arbitrary positive two-star.

## 9. Interface to current C01/C04/B04 work

The current C04/C01 multi-carry machinery starts from polynomial families of physical transitions with fixed anchors and many exact carries.

Checkpoint 14 provides exactly the multi-carry output on a **two-fixed-outer theta** forced by the original collision energy.

The next task is no longer to create carry spread. It is to exploit the two synchronized arms:

\[
(U_0,V,t_0,p_0),
\qquad
(U_1,V,t_0-\Delta,p_1).
\]

Three current tools are now directly relevant:

1. C04's canonical full-label replication norm;
2. C01/B04's fixed-cross-anchor voltage fibre;
3. A01's two-prime / row-colour harmonic structure.

The highest-value successor is to keep the exact CRT code and one canonical full label on each arm and prove a subpower fibre for the **joint two-arm label**, or isolate the first algebraic family where that fails.