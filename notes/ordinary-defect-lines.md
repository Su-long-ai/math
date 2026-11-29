# Ordinary-defect lines: a counterexample and a safe removal

Use the notation of [the shape theorem](fixed-resultant-shapes.md). Work first with the pure cubic and positive endpoints. Here $h=a+b-c-d$ is the defect of **one four-point block**, not that of the entire eight-point collision.

## A pointwise assumption fails

For $k\ge1$ and integer $10k\le t\le 11k$, let
\[
(a,b,c,d)=(t+4k,2t-k,t-4k,2t+k).
\]
All endpoints lie in $[1,23k]$. They are pairwise distinct. Direct expansion gives
\[
 h=6k,\qquad q=8kt,\qquad \ell=126 k^3,\qquad R=16k^2(t^2-9k^2).
\]
Every cross-side distance is at least $2k$. Thus the natural nondegenerate fixed $(\ell,h)$ fibre need not have divisor-sized multiplicity. The resultants of the different blocks here are distinct.

This remains true for sparse, expanding sets in the middle-density regime. For integer $r\ge2$ put $k=4r^3$, $M=23k$, and use just the $r$ parameters $t_j=10k+j+3rj^2$ ($1\le j\le r$). They lie in the displayed interval. The four endpoint ranges are disjoint and each map of $j$ is injective, so $n=4r$. The $t_j$ form a Sidon set: equal pair sums, reduced modulo $3r$, force equality of the index sums since they lie in $[2,2r]$; cancellation then gives equality of the sums of squares, hence equality as unordered pairs. As $A$ contains a translate of this set, $|2A-2A|\ge|2A|\ge r(r+1)/2$. For every fixed $0<\varepsilon\le1/2$ and all sufficiently large $r$, both the stated middle-density and expansion thresholds hold, and $h$ as well as every cross-distance is a constant multiple of $M$ in size. This refutes (F) in the earlier support note for this **natural local class** (e.g. choose $\eta<1/3$), not for any unknown stronger private predicate. Pairing two blocks from the family even gives whole ordinary defect zero: it is **not** a counterexample to the requested eighth moment, to the known fixed-whole-defect estimate, or to $c_\ell\ll M^\eta n$.

## Removing all three resonant pairings at once

Use signed coordinates $(z_1,z_2,z_3,z_4)=(a,b,-c,-d)$. For any partition into two pairs let $u,v$ be their sums and $S,T$ their differences in a fixed within-pair order. Then
\[
 4\ell=u^3+v^3+3uS^2+3vT^2.
\]
Here each pair sum is nonzero on $R\ne0$: equal-sign coordinates have nonzero sum, and opposite signs cannot cancel by nondegeneracy. Call the pairing resonant when $4\ell=u^3+v^3$.

**Theorem.** For fixed $\ell\ne0$, the number of admissible blocks resonant in at least one of the three pairings is $O_\eta(M^\eta n)$.

**Proof.** Since $(u+v)(u^2-uv+v^2)=4\ell$, the nonzero signed sum $s=u+v$ divides $4\ell$. It determines $uv=(s^3-4\ell)/(3s)$ and hence allows at most two ordered pairs $(u,v)$. For fixed $(u,v)$ choose the first signed endpoint in at most $n$ ways. Its mate and $S$ are then fixed, and $vT^2=-uS^2$ allows at most two $T$. These determine the other endpoints. Sum over the three pairings and absorb the divisor count. ∎

In particular all same-$\ell$ eight-tuples in which **at least one** block is resonant (including mixed pairs and unequal resultants) cost $O_\eta(M^\eta n^5)$, since $\sum_\ell c_\ell\le n^4$; there is no assumption on the partner beyond membership in the block class.

**Geometric interpretation.** Every rational affine line in the simultaneous level $\sum z_i=h,\ \sum z_i^3=\ell$ meeting this nondegenerate positive-endpoint class lies in the preceding resonant union. Its nonzero direction $\alpha$ satisfies $\sum\alpha_i=\sum\alpha_i^3=0$. Substituting $\alpha_4=-(\alpha_1+\alpha_2+\alpha_3)$ gives $-3(\alpha_1+\alpha_2)(\alpha_1+\alpha_3)(\alpha_2+\alpha_3)=0$. Pair the coordinates so that both direction-pair sums vanish. Now $u,v$ are constant nonzero on the line; write $(S,T)=(S_0,T_0)+t(s,t_1)$. Both slopes must be nonzero (otherwise the quadratic coefficient forces both zero). Vanishing of the quadratic and linear coefficients gives $us^2+vt_1^2=0$ and $uS_0s+vT_0t_1=0$; hence $S_0/s=T_0/t_1$ and $uS_0^2+vT_0^2=0$. This is exactly the resonance. This says nothing about points on the complementary nonsplit or nonzero-norm conics taken over *all* gaps.
