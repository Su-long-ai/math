# Close smooth pairs on the same real unit progression

OPEN globally. This absolute two-root upper is distinct from a
pointwise short interval or individual AP estimate.
Let \(y\le(\log X)^{3/2}\) be fixed, \(X^\kappa\le T\le X^C\),
and assume \(T/H\) and \(H/m\) both exceed fixed positive
powers of T. For genuine positive y-smooth roots,
\[
 \#\{x,x'\le T : |x-x'|\le H,\ x\equiv x'\bmod m,\ (xx',m)=1\}
 \ll X^{o(1)} T^{1/3}(H/m)^{1/3}T^{-c}
\]
for a fixed \(c>0\) depending on the margins. It includes the
diagonal. The unit-residue condition can be kept, or summed after
genuine gcd-class normalization when needed; that extension is not
needed below. This is a fixed improvement of the crude close-pair
bound, at actual index scale \(H/m\), not an upper on arbitrary
shifted gap pairs.

## Why the existing layered estimates extend here

Small roots \(\ll T^{1-\delta}\) are paid by their real cardinal and
the uniform AP capacity \(X^{o(1)}(H/m)^{1/3}\) at the other root.
Since H is polynomially below T, the remaining nearby roots have
comparable genuine heights \(V\) with \(T^{1-\delta}\ll V\ll T\).
Use smooth dyadic cutoffs and a compact smooth majorant of
\(|x-x'|\le H\). Their genuine two-dimensional Mellin kernel at
\(z_i=\log(x_i/V)\), \(\eta=H/V\) satisfies
\[
 \ll_A \eta(1+|t_1+t_2|)^{-A}(1+\eta |t_2|)^{-A}.
\]
Indeed set \(s=z_1,\ r=(z_2-z_1)/\eta\); after using the true difference
\(e^s(e^{\eta r}-1)/\eta\), the support is compact and all real
derivatives of the normalized cutoff are bounded. Repeated integration
by parts in s and r gives the exact two time scales and the Jacobian
η, uniformly on the fixed real strip.

Average a genuine \(\chi,\bar\chi\) modulo m, keeping the exact unit
equality. Write \(W=V/H\), \(R=mW=V^\omega\). For sufficiently small
fixed δ, the stated margins put ω into a compact subinterval of
\((0,1)\). The [layered Euler proof](polylog-friable-energy-layered-mellin-short-ap.md)
gives, on every translated W time interval and the actual character
bank, nested unsafe fraction \(R^{-(2\sigma-1/3+c_1)}\) down to any
fixed bottom just above 1/6. Its **moment and Markov stages**, through
its equation (2), only require polynomial R and polynomial product
height, not \(\omega<1/2\); the latter enters its separate
one-root AP contour bound. Here the same near-diagonal kernel is
averaged first along \(t_1=-t_2+u\) for fixed u; for each fixed u,
translated W intervals and the same character variable give
intersection measure at most the minimum of the individual bad
fractions. No character or time independence is assumed.
The two horizontal joins are dominated by functions spread on their
adjacent unsafe tiny cells as in the existing paired proof; the
two kernel scales vary by a bounded factor under these tiny shifts.
Thus joins, mixed joins and real layer fractions obey the same
bounds. Polynomial tails are paid by the arbitrarily high decay.

On two nonbottom layers put \(a_i=1/3-\sigma_i\), and sort
\(a_1\le a_2\). The normalized measure cost is at most
\(R^{-(1/3-2a_1+c_1)}\) (arbitrarily fine fixed mesh loss absorbed).
Relative to \(V^{2/3}\), the exponent is at most
\[
 -\omega/3-\omega c_1+(2\omega-1)a_1-a_2
 \le -\omega/3-\omega c_1
\]
since \(\omega<1\). The same inequality works for a mixed bottom
and nonbottom layer using the nonbottom restriction. The two
bottom layers cost \(V^{-2a_0}\), \(a_0\) arbitrarily near 1/6,
strictly better than \(V^{-\omega/3}\) on this compact range.
Summing the real kernel pieces (η times W=1) and dyads proves the
claimed gain over \(V^{2/3}R^{-1/3}=V^{1/3}(H/m)^{1/3}\).

## Application and limit in the actual moving-window receiver

At m=1, define A_i as the actual smooth vertices in disjoint real
H-cells. The improved close-pair bound controls \(\sum_i|A_i|²\).
For the actual real gap window counts N_I in
[the moving-window carrier](polylog-friable-energy-ordinary-arch-window.md),
each N_I is bounded by a fixed sum of the true integer convolution
of \(|A_i|\) with its reverse (the possible neighboring block-index
offsets). Discrete Young therefore gives
\[
       \sum_I N_I^2\ll X^{o(1)} T^{1+\sigma/3-c}
       \quad(H=T^\sigma),
\]
improving its false-window budget by \(T^{-c/2}\) after Cauchy.
The proof concerns close pairs centered at zero. It is not an
arbitrary long shifted smooth pair estimate and does not bound
the genuine signed interaction inside the surviving windows.
