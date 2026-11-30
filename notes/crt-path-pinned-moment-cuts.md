# Divisor-bounded actual triple fibres and two CRT path/square cuts

All original roots are distinct across the two signs and have polynomial height in $M$. The CRT interpretation uses the simple true CRT root graph of the magnetic inverse, not independent partner choices over two primes.

## 1. Three exact actual moments determine divisor-many quadruples

Let $(a,c)$ be the plus roots and $(b,d)$ the minus roots, with signed ordinary, square and cube moments $H,Q,C$. If $H\ne0$, translate all roots by the same rational number $-Q/(2H)$. The new quadratic defect is zero and the new cube defect is $C'=C-3Q^2/(4H)$, while the ordinary defect remains $H$. Put $T=b'+d'$ and let $u=a'c'$, $v=b'd'$ denote the translated products, so that $a'+c'=T+H$. The zero quadratic defect gives
\[
 u-v=HT+H^2/2.
\]
Substitution into the difference of two Newton sums of cubes gives
\[
 v=-HT/2-H^2/6-C'/(3H).
\]
Therefore the squared pair differences satisfy
\[
 (a'-c')^2=T^2+N,\qquad
 (b'-d')^2=(T+H)^2+N,\qquad
 N=\frac{4C'-H^3}{3H}.
\]
If $N=0$, both pairs contain the common root $T+H/2$, by direct recovery from their sums and squared differences; this is excluded. For nonzero $N$, clear a common polynomial-height denominator and factor the first difference of squares. This gives divisor-many $T$ and plus difference choices, followed by at most two minus differences and a bounded number of ordered tuples.

If $H=0$ and $Q\ne0$, the common ordinary pair sum $T$ is fixed by $C=(3/2)TQ$, and the difference of the two squared pair differences is $2Q\ne0$, again factoring. If $H=Q=0$, the pairs have equal sums and products and hence share roots, excluded. Thus every fixed $(H,Q,C)$ has $O_\eta(M^\eta)$ retained quadruples. No ambient box or fixed endpoint hypothesis is needed.

For a cubic-zero simple CRT eight-cycle viewed as two competing four-edge paths between the same two endpoints, matching *both* lower actual moment labels would thus bound the partner path by divisors, even in the presence of arbitrary carries. The independently perturbed magnetic trace has not been shown to supply those two equalities at affordable cost.

## 2. Two residue-only flags already pin a path

Use normalized CRT row/column digits $i,j$. A simple four-edge path from row $r$ to distinct row $t$ passes through an internal row $s$ and two columns $u,v$, with signs $+,-,+,-$; all three row digits and both column digits are distinct. Put
\[
 B=\sum\sigma i j=(r-s)u+(s-t)v,\qquad
 C_{21}=\sum\sigma i^2j=(r^2-s^2)u+(s^2-t^2)v.
\]
Then
\[
 C_{21}-(r+t)B=(r-s)(s-t)(u-v)\ne0.
\]
With endpoints fixed, the two flags $B,C_{21}$ pin $s,u-v$ up to divisor-many choices by this identity, and $B=(r-t)v+(r-s)(u-v)$ then pins $v$. The actual edges are uniquely recovered by CRT simplicity. This holds regardless of the unpinned $d$ coordinates. However the respective flag heights $O(P^2),O(P^3)$ exceed the direct magnetic localization budget; this is an arithmetic cap at pinned labels, not a means to enforce those labels.

## 3. An actual additive-separable square is cheap

If actual roots on a whole CRT subgraph are $x=q I_r+p J_s$ with fixed rational-height integral row and column potentials, a four-cycle has scalar
\[
 t=3pq(I-I')(J-J')\bigl[q(I+I')+p(J+J')\bigr]\ne0.
\]
The last factor is the sum of two positive opposite roots. At a fixed common row and a fixed score $t$, choose the first two factors as signed divisors; this gives the other row label, the column difference, and from the bracket the column sum, hence divisor-many squares through the row. The column case is symmetric. The arithmetic statement can also be phrased intrinsically: whenever an individual square has ordinary defect zero, it is an actual parallelogram and cubic mixed difference $3ab(2x+a+b)$ gives divisor-many such squares at fixed $t\ne0$, even absent global potentials.

Consequently every figure-eight having one square of zero ordinary defect has total count $O_\eta(M^\eta P\Delta^3)$: choose the other square in $O(P\Delta^3)$ ways and complete its zero-defect partner by the score. This does not force either defect to vanish in the extracted family, nor show that the two square scores are separately zero. It identifies a cheap branch distinguished from a mere zero total ordinary defect.
