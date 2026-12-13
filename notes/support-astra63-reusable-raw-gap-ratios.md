# Early ratios of actual raw gaps in two-prime cubic books

**A conditional receiver at the fifth-power scale, with a genuine
fifth-power example on which no short early ratio menu captures the
supplied stock.** Neither direction proves or disproves the scalar cut
for an assumed fixed-power excess. This note uses the very same
integer lags and actual raw marks as
[reusable cubic fibres](https://github.com/Su-long-ai/math/blob/c6e00ffc5beff7ad028a14e7d47c28df65463c2d/checkpoints/original-reusable-raw-cubic-fibres.md).

## 1. A ratio chosen before the tested book is seen

Work on a positive comparable shell after the integral affine
depression of the fixed cubic. Affine depression changes all score
differences by one fixed nonzero factor, and preserves raw residue
comparisons at good primes; accordingly, use \(\,g(x)=x^3+\kappa x\)
and write \(A\) for the depressed root set. If its tail is negative,
first reflect the raw coordinates and flip the score sign. Taking a
fixed shell and discarding a finite exceptional head is not part of
the argument below; the assertion here is for the resulting shell.

Let \(L=M^{o(1)}\), with \(M\) an upper bound for the raw height
(in the polynomial-height applications \(L=n^{o(1)}\)). Put a raw
\(p\)-mark on the two nonzero chords of the left book and a raw
\(q\)-mark on the two nonzero chords of the right. Here \(p,q\) are
distinct good primes. Let \(D_p,D_q\) be upper bounds on retained raw
class sizes in the respective books. Denote the number of ordered
right-book four-root records of total \(v\) by \(R_q(v)\), using
whatever sign reversal is needed to make the two readings equal.
Require \(v\ne0\); necessarily \(pq\mid v\).

An early list of size \(J\) may depend on the **entire actual right
book**, its \(v\), and the two primes. Require the ratio of the two
signed left raw gaps to occur in this list. The number of retained
records with the supplied ratio, including any signed weighting of
modulus at most one, is at most
\[
 L\left(J\sum_{\substack{0\ne v\\p\mid v}}R_q(v)
                 +n^2D_pD_q\right). \tag{1}
\]
In particular for \(p,q\asymp\sqrt n\), \(D_p\le Ln/p\),
\(D_q\le Ln/q\), and \(J=n^{o(1)}\), this is
\(n^{5+o(1)}/(p^2q^2)\). The same conclusion with a loss \(n^{O(\eta)}\)
holds for class caps \(D_p\le L n^{1+\eta}/p\) and similarly at \(q\).
Lists chosen after the tested left roots have been seen are not
allowed. The sides can be reversed.

For the proof write the left gaps and centre sums as
\(h_i=x_i-y_i\ne0,\ t_i=x_i+y_i>0\). The true lag obeys
\[
 4v=h_1(h_1^2+3t_1^2+4\kappa)+h_2(h_2^2+3t_2^2+4\kappa).
\]
For a given reduced ratio \(h_2/h_1=a/b\), write
\(h_1=bd,h_2=ad\), so \(d\mid4v\). This gives \(L\) candidate
actual gap pairs. Put
\[
 C=(4v-h_1(h_1^2+4\kappa)-h_2(h_2^2+4\kappa))/3.
\]
If \(C\ne0\) and integral, the norm identity
\((h_1t_1)^2+h_1h_2t_2^2=h_1C\) gives \(L\) solutions.
For square split use ordinary factorization of \(h_1C\). Otherwise
count principal ideals with absolute norm \(|h_1C|\) in the maximal
quadratic order and then units of bounded height: at most
\(\tau(|h_1C|)^2\) ideals, and \(O(\log M)\) units per ideal
(in the imaginary case \(O(1)\)). The unit bound is uniform, since a
nontrivial positive real unit of absolute value \(>1\) is at least the
golden ratio. Each centre sum and gap determines the two true roots.

The zero-norm case is counted over the entire left book without any
ratio instruction. Fix its first actual chord in at most \(nD_p\)
ways. Now \(h_2t_2^2=-h_1t_1^2\ne0\) determines the second chord up
to \(L\) by the integer divisor bound. For its resulting \(v\), the
opposite book has at most \(LnD_q\) choices: fix one actual right
chord and use the cubic divisor bound on the remaining prescribed
nonzero difference. This proves (1). The argument is an upper on the
absolute proper inventory, not just on a cancellation of its signs.

## 2. A dense fifth-scale obstruction to automatic early menus

Let \(A=\{1,\ldots,n\}\), \(f(x)=x^3\), \(d=0\), and let distinct
\(p,q\asymp n^{1/2-\epsilon}\) be primes congruent to \(2\bmod3\),
where \(0<\epsilon<1/6\) is fixed. For each sufficiently large \(n\)
such primes exist by the prime number theorem for this fixed
progression. All retained raw class caps are \(O(n/p)\), \(O(n/q)\).

Cauchy on the actual nonnegative four-score counts gives
\(T_8\gg n^5\), since their support lies in an interval of length
\(4n^3\). The uniform cubic localized eighth-moment bound
\(T_8\le Ln^4 M\) with \(M=n\) gives the other direction.
The proof of the
[reusable fibre theorem, §§2–4](https://github.com/Su-long-ai/math/blob/c6e00ffc5beff7ad028a14e7d47c28df65463c2d/checkpoints/original-reusable-raw-cubic-fibres.md#2-dyadic-thinning-and-harmonic-gain)
uses only its condition (1) and \(H(d)\ge T/L\), not a separate
strict \(T\ge n^{5+\delta}\) once these are checked. Here
\(\lambda=\sqrt T/n^2\gg\sqrt n\), \(R_i=1\) (cubes permute these
prime fields), \(m=pq,\ell=1\), and (1) holds with any sufficiently
small fixed power of slack below \(\epsilon\). It therefore produces
\[
  \#\{\text{actual proper original records},\ v\ne0\}
                 \ \ge\ n^5/(L p^2q^2). \tag{2}
\]
No one has assumed a super-fifth example.

With \(p\mid v\) and both right raw chords marked at \(q\), the right
book has at most \(O(n^4/(p q^2))\) records in total. Choose one full
\(q\)-chord in \(O(n^2/q)\) ways and one endpoint of the other in
\(n\) ways. The final endpoint lies in one residue class modulo
\(p q\): its score mod \(p\) is determined and cubing permutes
\(\mathbb F_p\), and its raw residue mod \(q\) is fixed. Since
\(p q\ll n\), this costs \(O(n/(p q))\).

The second term of (1) also gains the missing prime in this example.
On its zero-norm left stock write \(t_1=a u,t_2=b u\) with positive
coprime \(a,b\). Then \(h_1=b^2w,h_2=-a^2w\) with integer
\(w\ne0\) divisible by \(p\). Consequently
\[
  4v=w^3(b^6-a^6),\qquad
  a,b\le\sqrt{n/|w|}\le\sqrt{n/p}=o(q).
\]
If \(q\nmid w\), then \(b^6=a^6\bmod q\) implies \(b=\pm a\bmod q\)
because \(q\equiv2\bmod3\). The size bound makes \(a=b\) the only
option, which gives \(v=0\). Thus \(pq\mid w\). For fixed \(w\) and
\(\max(a,b)=j\) there are \(O(j)\) choices of \(a,b\) and \(O(n/j)\)
choices of \(u\). Summing \(O(n\sqrt{n/|w|})\) over the nonzero
multiples \(w\) of \(pq\) with \(|w|\le n\) gives
\(O(n^2/(p q))\) left records. For each, the right book costs at most
\(Ln^2/q\) as above. Both the zero-norm and nonzero-norm inventory
with an early list of size \(J\) therefore cost at most
\[
 L(J+1)n^4/(p q^2). \tag{3}
\]
For \(J\le n^{1/2+\epsilon-c}\) with any fixed \(c>0\), (3) is a
power-small proportion of (2). This comparison works even if a
new list is selected for every actual right quartet, and even if
only the supplied class-size dyads are measured: the upper counts
the full endpoint. Repeated endpoints cannot generate the lower
in (2), which is after the genuine inclusion-exclusion.

Thus an early menu is a useful sufficient condition only if a new
argument extracts it on the assumed excess, not from ordinary two
raw marks, class caps and a nonzero true lag alone. No numerical
regression or global upper is asserted in this note.
