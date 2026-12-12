# Fourth-scale receiver for exact polynomial relations between true shift moments

**Status.** Exact integer receiver on the genuine eighth-moment words, including repeats. It does not supply a polynomial relation in the original stock, and it is not a receiver for its modular or approximate counterpart. Extends the [fixed third-moment self](https://github.com/Su-long-ai/math/blob/d482d502/notes/support-astra63-exact-cubic-shift-moment-fourth-scale.md).

Let \(f(t)=a t^3+b t^2+c_f t+e_f\) be a fixed integer cubic, \(A\subset[1,M]\cap\mathbb Z\), and \(n=|A|\). Write \(D_i=Q_i-P_i\) and \(A_j=\sum_{i=1}^4D_i^j\) for a true word \(\sum f(P_i)=\sum f(Q_i)\). For every **predeclared** rational polynomial \(H\) of degree at most three, with numerator and denominator of each coefficient at most \(M^C\) in magnitude,
\[
 \#\{(P,Q)\in A^4\times A^4:\ \text{true score equality},\
                  A_3=H(A_1)\}\ll_{f,C,\epsilon} M^\epsilon n^4. \tag{1}
\]
A list of \(J\) such fixed polynomials costs \(J\) times this bound. The generic two-chord decoder below can also use a polynomial chosen from the actual two complete initial chords; the exceptional cases do not justify this general change to (1).

## Tail decoder

Leave two nonzero shifts \(x,y\) of the same strict sign unfinished. Once the other two actual chords are fixed, write \(s\) for the sum of their two shifts and \(B_0\) for the sum of their cubes. Write \(z=x+y\ne0\), \(v=x-y\) and \(H(t)=\lambda t^3+\nu t^2+\mu t+\xi\). The equation is
\[
 z^3+3zv^2=4\big(H(s+z)-B_0\big).                           \tag{2}
\]
* If \(R=H(s)-B_0\ne0\), then \(z\) divides the nonzero integer \(4qR\) after multiplying by a common denominator \(q\). Each \(z\) gives at most two possible \(v\), hence \(M^{o(1)}\) tails.
* If \(R=0\), then
\[
 3v^2=(4\lambda-1)z^2+4(3\lambda s+\nu)z+4H'(s).            \tag{3}
\]
For \(4\lambda-1\ne0\) and nonzero discriminant this is a nonzero binary norm equation after completing the square. Clearing denominators only changes polynomial heights; the uniform norm argument in the fixed-self note bounds it by \(M^{o(1)}\). The discriminant divided by \(16\) is
\[
 \Delta(s)=3\lambda(1-\lambda)s^2+
              2\nu(1-\lambda)s+\nu^2-(4\lambda-1)\mu .     \tag{4}
\]
* A separate crude bound for (3), regardless of its discriminant, is \(O(n^2)\) on \((A-A)^2\). With \(x\) fixed it is quadratic in \(y\), with leading coefficient \(3-(4\lambda-1)\). If that coefficient is zero, its linear coefficient is \(-12x-4(3\lambda s+\nu)\), nonzero except at a single \(x\); this one \(x\) can add at most \(|A-A|\) choices.

For fixed tail \(x,y\), the genuine score equality now imposes a **definite** binary quadratic on the two remaining midpoint labels \(Z_i=6aP_i+3aD_i+2b\):
\[
 \sum_iD_iZ_i^2=-3a^2A_3-(12ac_f-4b^2)A_1.               \tag{5}
\]
The two unfinished coefficients have the same sign, so the count is \(M^{o(1)}\) by the imaginary quadratic norm bound, including at zero target. Thus the first two bullets prove (1) whenever either of their divisor/norm decoders applies. If \(R=0\) and a nonzero prefix sum \(s\) is restricted to \(M^{o(1)}\) fixed values, then \(B_0=H(s)\) fixes its two shifts up to interchange. These prefix chords then cost \(n^2\) instead of \(n^4\). The crude \(O(n^2)\) tail bound and (5) suffice on that sector.

## Four nonzero shifts

Except for an easy special family, some allowed prefix has \(s\ne0\). Indeed the same-sign cases \(2+2\) or \(4+0\) admit a same-sign prefix as well. In the \(3+1\) case an allowed prefix contains the minority shift \(u\) and one of the majority shifts. If each of the three such sums is zero, the shifts are \(u,-u,-u,-u\); fixing one complete chord freezes all actual differences, and the other prefix midpoint and the two definite tail midpoints cost at most \(M^{o(1)}n\) more.

If \(4\lambda-1\ne0\), a nonidentically zero polynomial (4) has at most two exceptional \(s\)'s and the last paragraph of the decoder applies. If (4) vanishes identically, either \(H\) is constant or
\[
 H(t)=(t+h)^3+\xi-h^3,\qquad h=\nu/3 .
\]
The constant case was already proved in the fixed-self note. In the shifted-cube case and \(R=0\), equation (3) becomes \(v^2=(z+2(s+h))^2\), so one tail shift equals \(-s-h\). Together with the two prefix shifts this makes a triple with sum \(-h\) and cube sum \(\xi-h^3\). Its three pair-sums have product \(-\xi/3\).

If \(\xi\ne0\), the three pair-sums, hence the triple, have only \(M^{o(1)}\) possibilities by integer divisibility. The prefix has two fixed differences, and the remaining free tail difference has at most \(n^2\) possibilities. Use (5). If \(\xi=0\), two of the triple are opposite, and the third shift is the fixed number \(-h\). Choose the two complete chords outside the opposite pair, costing \(n^3\) because one has a fixed shift. If their score sum is \(K\ne0\), then for the middle pair with shifts \(t,-t\) one has
\[
 t(Z_1-Z_2)(Z_1+Z_2)=-12aK ,
\]
so there are \(M^{o(1)}\) completions. For \(K=0\), the fixed-shift chord has at most \(n\) choices and the opposite prescribed score difference has \(M^{o(1)}\) choices for the second chord outside the pair. Here and below a nonzero score difference uses \(D\mid\Delta f\) followed by a quadratic, while a zero score difference with a nonzero shift has only \(O_f(1)\) solutions by the fixed definite conic \(a(X^2+XY+Y^2)+b(X+Y)+c_f=0\). The opposite pair costs at most \(2n^2\) in this zero-target case: fix its first complete chord and then \(Z_2=\pm Z_1\).

It remains to treat \(\lambda=1/4\). At \(R=0\), writing \(r,t\) for the prefix shifts gives
\[
 3s(r-t)^2=4\nu s^2+4\mu s+4\xi .                          \tag{6}
\]
If \(\xi\ne0\), use an allowed \(s\ne0\). It divides \(4q\xi\), so the \(O(n^2)\) crude tail bound suffices as above. If \(\xi=0\), discard words already paid by any \(R\ne0\) prefix. With sign split \(2+2\) or \(4+0\), take complementary same-sign prefixes. Their nonzero sums \(s,z\) satisfy \(H(s)+H(z)=H(s+z)\), so expanding gives \(s+z=-8\nu/3\). Consequently \(A_3\) is one fixed value and the fixed-self note pays this sector. With sign split \(3+1\), choose the minority complete chord (at most \(n^2\)) with its true shift \(u\). Every majority shift \(d\) either equals \(-u\), or satisfies \((u-d)^2=(4\nu/3)(u+d)+4\mu/3\). Thus there are at most three options for each shift. Choose one majority complete chord (at most \(3n\)); the other two are a definite tail with at most nine pairs of shifts. Equation (5) finishes.

## Fewer than four nonzero shifts

With three nonzero shifts, choose a same-sign tail; the complete prefix contains a nonzero chord whose shift is \(s\), and one repeated pair. The nonzero residual \(H(s)-s^3\) is already covered. If \(H(t)\not\equiv t^3\), its zero residual permits at most three fixed \(s\)'s, so the prefix costs \(O(n^2)\) and the crude tail bound completes. If \(H(t)\equiv t^3\), the sum-of-three-cubes identity forces a pair of opposite shifts. Choose the remaining nonzero chord and the repeated pair, and use the same opposite-pair factorization. When its target is zero the chosen nonzero chord has only \(O_f(1)\) options, and the opposite pair costs at most \(2n^2\). With at most two nonzero shifts, the actual score equality alone costs \(M^{o(1)}n^4\) as in the fixed-self note. This completes (1).

## Scope

In particular (1) pays exact fixed ratios \(A_3/A_1^3=\lambda\) (and the associated exact relation also covers \(A_1=0\)), not merely rational ratios whose secants split, and exact affine or quadratic readouts of \(A_1\). One cannot infer the true relation from a single prime residue, nor count all \(M^{O(1)}\) potential polynomials by treating them as a fixed menu. The four source-shore raw roots alone are not the two complete initial chords used here.
