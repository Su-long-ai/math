# A folded fourth cut for large effective square pitches

There is a true target-scale removal even when the actual
diagonal defect \(E\) is unknown and not in a short window.
It uses the simultaneous actual conditions
\(\rho^2\mid B=b+c\) and \(\rho\mid s=d-a\) supplied
by a large effective square-root pitch in the
[diagonal defect argument](true-rectangle-nonzero-diagonal-defect-window.md).
The main gain is that the positive diagonal recovers
**both original prime labels** after its genuine center
difference is supplied by the square.

Use \(M\asymp n^2,\ P=n^a,\ Q=n^{1/2+\beta}\), the
true \(p,q,pq\)-light row banks, and the benchmark
\(B_4=n^{6+2\delta}/(P^5Q^4)\) of the
[actual fourth reduction](large-q-row-bank-fourth-benchmark.md).
The four real roots satisfy
\[
 p\mid b-a,d-c,\qquad q\mid c-a,d-b,\qquad
 A=a+d,\quad B=b+c,\quad w=A-B\ne0 .
\]
Assume \(s=d-a\ne0\), as on the eight-distinct family;
this holds automatically in distinct own \(p\)-rows.
Both \(p,q\) are actual distinct primes, not sample labels
of an auxiliary grid. The roots have common nonzero real
sign and the depressed cubic is \(f(x)=x^3+kx\).
One can take the common nonzero-sign score tail.
Alternatively, in the same-sign binary sum bound below,
a zero depressed score is handled by
\(x^2-xy+y^2=-k\) on this same-sign root piece (when
nonempty a nonzero positive-definite norm level).
The case \(w=0\) was counted separately in the
[parallelogram cut](true-rectangle-discriminant-pivots.md#1-the-discriminant-and-four-exact-pivots).

For \(1\le K\ll M\), mark every actual square with at least
one positive integer \(\rho\) such that
\[
             \rho\mid s,\qquad B=m\rho^2,\qquad
                         0<|m|\le K .                       \tag{1}
\]
In particular this contains the sector
\(|B|/\rho_{\rm eff}^2\le K\) for the genuine effective
square-root factor \(\rho_{\rm eff}\) of the congruence
\(s^2\equiv (b-c)^2+E\bmod B\): in each local branch used
to define \(\rho_{\rm eff}\), its local factor divides
the actual square root \(s\). No \(E\)-value or curve is
supplied in (1).

## 1. An \(L^2\) majorant retaining the exact scalar score

At each named bank \(i_0=(p,q,i,j)\), name the two own
\(p\)-rows by \(i,j\), so \(a,b\) use \(i\) and \(c,d\)
use \(j\). Use the actual root pools after the same legal
trims, or enlarge to the full parent pools with the
prescribed \(p,pq\) caps. Denote
\(m_0\ll M^\eta n/(P Q)\) the actual \(pq\)-cell cap.
For each \((m,\rho)\) from (1), write \(B=m\rho^2\).
Split the negative diagonal by \(b\bmod pq\), denoted \(r\).
The true negative diagonal phase is
\[
 C_{B,r}(\alpha)=
 \sum_{\substack{b+c=B\\b\equiv r\ (pq)\\ b,c\ {\rm actual}}}
                        e(\alpha(f(b)+f(c))).
\]
Its population is \(m_{B,r}\) and
\(\|C_{B,r}\|_4\ll M^\eta m_{B,r}^{1/2}\).
Indeed the score is a constant plus \(3B(2b-B)^2/4\);
equality at fourth order reduces to a sum of two squares
on either side. Exposing one root from each side gives a
fixed difference of squares (divisor-many lifts if
nonzero), while the zero difference has only the two
square signs on each pair. No full ambient fourth
estimate for the cubic input is used here.

Given \(B,r\), the residues of \(b,c\) are fixed on both
axes. Let \(P_{B,\rho,r}(\alpha)\) be the positive diagonal
phase \(\sum e(\alpha(f(a)+f(d)))\) over the two crossed
actual \(pq\) endpoint cells, also requiring
\[
                        0\ne d-a\in \rho\mathbb Z,\qquad
                        a+d\ne B .
\]
Let \(U_{B,\rho,r}\) be its population. It has \(U\le m_0^2\).
For any fixed exact nonzero two-root signed sum the binary
cubic factorization gives \(M^\eta\) lifts: after fixing the
nonzero signed sum of the actual root arguments from the
divisors, its genuine residual quadratic determines the
remaining roots. As above, avoid zero scores by the common
nonzero-sign depressed-score piece, or use the definite
norm for the zero same-sign score. Thus
\(\|P\|_2^2\ll M^\eta U\), and \(\|P\|_\infty\le U\)
gives
\[
                    \|P\|_4\ll M^\eta U^{3/4}
                               \le M^\eta (m_0 U)^{1/2}.
\]
These norm bounds do not assume the positive cells form
a complete product after the restrictions.

Let \(H_{i_0}=\sum_{m,\rho,r}P_{B,\rho,r}\overline{C_{B,r}}\).
Its coefficients are nonnegative, and it is a coefficientwise
majorant of the marked first-square count at every **actual**
score \(D=f(a)+f(d)-f(b)-f(c)\), without replacing \(D\)
by a congruence. Multiple \(\rho\)'s can safely overcount
a square. Hölder and Cauchy give
\[
 \|H_{i_0}\|_2^2
 \ll M^\eta m_0
       \Big(\sum_{m,\rho,r}m_{B,r}\Big)
       \Big(\sum_{m,\rho,r}U_{B,\rho,r}\Big).                \tag{2}
\]

## 2. The two different saves in the population factors

At a fixed signed \(m\), the actual negative graph on the
two \(p\)-rows has edges \(b+c=m\rho^2\). The codegree of
two distinct \(b,b'\) is divisor-size: a common \(c\)
gives \(m(\rho^2-(\rho')^2)=b-b'\ne0\).
If the \(p\)-row populations are at most \(N\ll M^\eta n/P\),
the usual second-moment calculation gives
\(O(M^\eta N^{3/2})\) actual edges (sum degrees squared at
the \(c\)-side, then Cauchy). The edge determines the positive
\(\rho\) at fixed \(m\). Thus at each named bank
\[
                   \sum_{m,\rho,r}m_{B,r}
                         \ll M^\eta K(n/P)^{3/2}.          \tag{3}
\]

In contrast, the positive population is summed **globally**.
Expose just the actual ordered \(a,d\), hence the nonzero
\(s=d-a\). The divisor \(\rho\mid s\) has \(M^\eta\)
choices, and choosing the signed \(m\) has \(O(K)\)
choices. Now \(B=m\rho^2\) is determined, and
the nonzero \(w=a+d-B\) is divisible by both true
\(p,q\), forced by the crossed residue prescription.
Their label choices therefore cost only divisors of
this **actual nonzero integer**. Given \(a,d,B,p,q\),
the \(p\)-rows are \(i=a\bmod p,j=d\bmod p\), and
the single \(r=b\bmod pq\) is specified by
\(b\equiv a\pmod p,b\equiv d\pmod q\);
its other corner has \(c=B-b\).
No free \(P\), \(Q\), or row sum remains:
\[
                 \sum_{i_0,m,\rho,r}U_{B,\rho,r}
                              \ll M^\eta K n^2 .            \tag{4}
\]
Including \(w=0\) in this positive bank would invalidate
the prime recovery and is not allowed.

Combining (2)–(4) gives the actual second-moment bound
\[
                S=\sum_{i_0}\|H_{i_0}\|_2^2
                         \ll M^\eta\frac{K^2 n^{9/2}}{P^{5/2}Q}.
                                                               \tag{5}
\]
At the relevant scale this would lose an entire factor
\(PQ\) if the labels were charged independently before
choosing the positive diagonal.

## 3. Relative fourth-bank pruning

For the marked first square and an independent second
square of equal exact \(D\) in the same named bank,
use coefficientwise nonnegativity before Cauchy.
If \(G_{i_0}\) is the original bank, the second-square
phase is \(|G_{i_0}|^2\) and its squared norm is the actual
fourth moment. Summing yields
\[
 \#\{\text{marked true folded collisions}\}
       \ll \left(S\,\mathcal E_4\right)^{1/2},
       \qquad
 \mathcal E_4=\sum_{i_0}\int |G_{i_0}|^4 .
\]
A fixed number of independently trimmed role banks can
be treated in the same way. Thus **relative to a record
\(\mathcal E_4\ge B_4\)** the entire sector (1) is negligible
with a fixed power margin if
\[
                       2\log_n K+\tfrac52 a+3\beta<2\delta .
\]
This is not an unconditional absolute \(B_4\) estimate
when \(\mathcal E_4\) itself is much larger. It is a
legitimate positive pruning before the signed four-distinct
comparison, not a pointwise estimate on shifted phases
or an absolute estimate on arbitrary signed mask terms.
The opposite diagonal sector follows by interchanging
the two true diagonals. Generic small effective
\(\rho\) and large variable \(E\) remain open.

For an actual pure-cube family with \(|m|=1\), take fixed
\(p=5,q=11\), \(\rho=1+6050\ell\), \(\ell\ge1\), and
\(B=\rho^2,\ t=3,\ s=47\rho,\ w=110,\ A=B+w\).
The four genuine positive roots
\[
 (a,b,c,d)=((A-s)/2,\ (B+t)/2,\ (B-t)/2,\ (A+s)/2)
\]
are distinct, have both native depth-one matchings,
and have distinct nonzero native \(q\)-derivatives.
The actual \(E=2319\rho^2-9\) is not in a small
nonzero window, and the exact effective factor is
\(\rho\), since \(t^2+E=2319B\). This checks only
nonemptiness of genuine marked squares, not a paired
energy lower or an example with growing native labels.

[Exact regression](../experiments/true_rectangle_large_square_pitch_checks.py)
checks the genuine family and the scorewise positive
majorant on a finite actual bank.
