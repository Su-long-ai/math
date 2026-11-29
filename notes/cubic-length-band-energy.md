# Arbitrary endpoint sets: short and displaced length bands

This applies to pure cubes of arbitrary $A\subset[1,M]\cap\mathbb Z$, $n=|A|\ge1$, without interval regularity or a square-sieve assumption. The same proof applies to any fixed integral cubic with positive domain for lengths; its derivative is not assumed invertible.

## Uniform localized bound with ambient height

For $B\subset A$ inside an interval of length $H\ge1$, set $F_B(\alpha)=\sum_{a\in B}e(\alpha a^3)$, $e(z)=\exp(2\pi iz)$. Then
\[
 \int_{\mathbb T}|F_B|^8\ll_\eta M^\eta H|B|^4.
 \tag{1}
\]
This is the partial ordinary-defect proof of [Hughes–Wooley, Theorem 4.1](https://arxiv.org/abs/1911.12262), keeping ambient height only inside the divisor factor. In detail, use
$F_B(\alpha,\beta)=\sum_{a\in B}e(\alpha a^3+\beta a)$ and split by the partial linear defect $h=x_1+x_2-y_1-y_2$. It takes $O(H)$ values; each is a Fourier coefficient of the nonnegative integrand $|F_B(\alpha,\beta)|^4|F_B(\alpha,0)|^4$, bounded above by its zero coefficient. At $h=0$ write $s=x_1+x_2=y_1+y_2>0$. The partial cubic defect factors as $-3s(x_1-y_1)(x_2-y_1)$. For a fixed nonzero defect the three factors have divisor-many ordered choices and fix all four roots (from $2y_1=s-(x_1-y_1)-(x_2-y_1)$). For defect zero the multisets of roots agree and the partial count is $O(|B|^2)$. The other four variables have total mass $|B|^4$ and their zero-defect count is $O_\eta(M^\eta|B|^2)$ by the nonzero cube-difference divisor bound. This proves (1), uniformly in the position of the interval. For a general fixed cubic $P(z)=a_3z^3+a_2z^2+a_1z+a_0$, replace $3s$ by $3a_3s+2a_2$; this is injective in $s$, and its possible vanishing adds one fixed ordinary sum $s$ to the zero-defect count, contributing at most $|B|^2$. The general nonzero difference bound follows by factoring out $x-y$; there are at most three roots per value of $P$ in its zero-difference count.

## One length band or a sparse graph of root intervals

Let $\mathcal B$ be any selection of ordered nonzero chords. Let $G_\mathcal B=\sum_{(a,b)\in\mathcal B}e(\alpha(a^3-b^3))$. Partition the root line into disjoint integer bins of width $H$, set $A_i=A\cap I_i$, and assume the bin pairs of the selected chords lie in a directed graph with $0$-$1$ adjacency operator $D$ on the bins. Then
\[
 \|G_\mathcal B\|_4^4\ll_\eta M^\eta H\|D\|_{2\to2}^4n^4.
 \tag{2}
\]
Indeed the $L^4$ fourth power counts additive quadruples of values with nonnegative coefficients, hence is monotone under including all chords for allowed bins. For the enlarged polynomial $G_D=\sum_{D_{ij}=1} F_{A_i}\overline{F_{A_j}}$,
\[
 |G_D(\alpha)|\le \|D\|\sum_i |F_{A_i}(\alpha)|^2.
\]
Now Minkowski and (1) bound its $L^4$ norm by $O_\eta(M^\eta H^{1/4}\|D\|\sum_i|A_i|)$, adjusting $\eta$ after taking fourth powers. If $D$ is not symmetric, the same argument still applies. With one signed or absolute **length band of width $H$**, anywhere on the length axis, every in- and out-degree is bounded by an absolute constant. In particular
\[
 E_+(V_{\mathrm{band}})\le\|G_\mathcal B\|_4^4\ll_\eta M^\eta Hn^4.
 \tag{3}
\]
Here $V_{\mathrm{band}}$ is the support of the selected values, and each occurs with at least unit multiplicity. Many length bands are also allowed if the resulting bin graph is sparse; (2) makes the operator cost explicit.

## Consequences for the original tasks

* **Target-scale arbitrary input cut:** take a band of width $H\le n$ (or symmetrize the band by adding its reflection). Then (3) has size $M^\eta n^5$, so the [mixed norm removal](direct-energy-bridge.md) removes all four-chord collisions with one chord lying there, with no constraint on its partners. In particular the arbitrary-$A$ short chord threshold increases from $n^{3/4}$ to $n$. A length band may be centered at a macroscopic length. This statement does not sum over an uncontrolled number of separate bands.
* **An independent #5737 short-chord saving at the critical scale:** write $E_+(V)=\|\sum_{v\in V}e(\alpha v)\|_4^4\ll_\eta M^{1+\eta}n^4$, by (1) with $H=M$. Mark any fixed edge of the four-vertex scalar rectangle whose chord admits a witness in the band. By permuting latent vertices, make this one side of an oriented four-cycle. Drop the two opposite-diagonal conditions; the remaining support count is bounded above by the mixed-fourth count of one band value and three ordinary values. In fact the ordered four-cycle values determine the entire latent quadruple up to translation from the anchored vertex, so this is a counting bound, not just an implication of identities. Hölder and (3) bound the result by
\[
 O_\eta\!\left(M^\eta H^{1/4}M^{3/4}n^4\right)
 =O_\eta\!\left(M^\eta n^6(H/M)^{1/4}\right)\quad(n\asymp\sqrt M).
\]
Summing the six choices is harmless. At $H=M^{1-\sigma}$ one gets $M^\eta n^{6-\sigma/2}$ for **arbitrary $A$**: enough for a fixed improvement in this subcount and independent of the source's square sieve, though weaker than its claimed $n^{6-\sigma}$. If two marked distinct edges have length within the band, put both in the same four-cycle (every two edges of a $K_4$ occur in a common four-cycle); then Hölder gives $M^\eta n^6(H/M)^{1/2}$, which does have the full $n^{6-\sigma}$ saving. These bounds also apply to bands away from length zero.
* **Re-pairing a triangle:** suppose three original edge values form a triangle, hence its six witness roots satisfy a signed $3+3$ cube equality. If they can be paired across signs as three short chords with nonzero values, with those new lengths all at most $H$, the number of possible two independent original triangle form values is at most the number of such signed six-root tuples. Count the latter using $\int G_{\le H}^3\le \|G_{\le H}\|_4^2\|G_{\le H}\|_2$. The last norm is $O_\eta(M^\eta n)$ by divisor multiplicities. This gives $O_\eta(M^\eta H^{1/2}n^3)$ and after two additional sign choices and one remaining independent K4 form (at most $n^2$ values) the rectangle subcount is $O_\eta(M^\eta H^{1/2}n^5)$. At $n\asymp\sqrt M$ this is $M^\eta n^{6-\sigma}$. This covers some presentations in which all original six chords are macroscopic: the short chords need exist only after re-pairing one triangle. It need not hold for every arrangement of the root intervals.
