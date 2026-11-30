# A positive reflected trace aligns two true lengths at a dominant modulus

This is a second inverse at the fifth-power threshold. Its modular pattern
is **different** from the two ordinary CRT matchings: two true vertical
chords have a common divisibility \(q\), and their signed *ordinary
lengths* agree modulo a much larger \(p\). The second transversal
pairing is reflection of ordinary root residues, not equality of those
residues. This is not an upper on the nonzero aligned length discrepancy.

As in the [large-pitch square theorem](edge-colored-crt-squares-beyond-small-moduli.md),
fix an integral cubic \(P\), work on its injective one-sign depressed tail
in \([1,M]\), and choose \(A\) so the ratio \(T_8(A)/|A|^5\) cannot
improve by subsetting. Write \(T=T_8(A)\) and \(n=|A|\). Suppose \(M\le n^C\) and
\(T\ge n^{5+\delta}\) for fixed \(\delta>0\).

For fixed \(a,b>0\), let \(p\asymp n^a,\ q\asymp n^b\) be distinct
primes. We may take
\[
                     a+b>1,\qquad a+2b<1+\delta .
\tag{1}
\]
For all but a power-small fraction of prime pairs there are
\(\gg T/(p q^2)\) ordered eight-distinct-root exact scalar collisions
with four marked actual roots \((x_1,x_2;y_1,y_2)\), such that
\[
 \begin{gathered}
 d_1=x_1-y_1,\quad d_2=x_2-y_2,\qquad
 q\mid d_1,d_2,\quad pq\mid d_1-d_2,\quad d_1-d_2\ne0,\\
 \ell=P(x_1)+P(x_2)-P(y_1)-P(y_2)\ne0.
 \end{gathered}
\tag{2}
\]
The other four actual roots supply exactly the opposite defect in the
full signed equation. This reaches \(pq>n^{1+\gamma}\) for some fixed
\(\gamma>0\) for **every** fixed \(\delta>0\).
The lower aggregated over the prime labels is
\(\gg T n^{-b}/(\log n)^2\), with bounded multiplicity of labels after
forgetting them. This costs only one power of the smaller turn modulus
after the prime average.

## 1. The reflected convolution is positive before integrating

For \(\beta\in p^{-1}\mathbb Z/\mathbb Z\), let the \(q\)-component
vector \(v(\alpha,\beta)\) have entries
\(\sum_{x\in A,\ x\equiv j\bmod q}e(\alpha P(x)+\beta x)\).
Then
\[
 \mathcal D(\alpha)=\frac1p\sum_\beta
       \|v(\alpha,\beta)\|_2^2\|v(\alpha,-\beta)\|_2^2
   \ \ge\ \frac{|F_A(\alpha)|^4}{p q^2}.
\tag{3}
\]
Indeed the term \(\beta=0\) is nonnegative and
\(\|v(\alpha,0)\|_2\ge |F_A(\alpha)|/\sqrt q\).
The expansion selects two actual signed chords with \(q\) dividing
each length and equal length residue modulo \(p\).
Equivalently the alternative matched pairs have the same reflected
center modulo \(p\), namely
\(x_1+y_2\equiv x_2+y_1\bmod p\).
The two signs of \(\beta\) are essential: replacing both by the same
sign would align the *opposite* lengths instead.

## 2. Color the actual inner roots and use injectivity into the product cells

For fixed \((\alpha,\beta)\), assign each actual root an independent
uniform color in \(\{1,2,3,4\}\), and write \(v_i^\pm\) for the color
parts of \(v(\alpha,\pm\beta)\). Then
\(\langle v_2^+,v_1^+\rangle\langle v_4^-,v_3^-\rangle\), with
\(\langle u,v\rangle=\sum_j\overline u_jv_j\), has expectation
\(4^{-4}\) times the product in (3) expanded over **distinct** actual
inner roots. Its mean without color fluctuation would be
\(4^{-4}\|v^+\|_2^2\|v^-\|_2^2\).
The fourth-mean norm of each centered color vector is \(O(\sqrt n)\):
expand the squared squared Hilbert norm of its independent sum
with zero-mean bounded coefficients and unit-length summands.
Only fourfold and two-pair choices survive, bounded by \(O(n^2)\).
Telescoping in the four vectors and Hölder in probability now give
a pointwise real lower, with \(S_\pm=\|v^\pm\|_2\),
\[
 I(\alpha,\beta)
  \ge c S_+^2 S_-^2-C\big[n(S_+^2+S_-^2)+n^2\big].
\tag{4}
\]
To verify the form of the error, if both \(S_\pm\) exceed a sufficiently
large multiple of \(\sqrt n\), each of the four telescoping terms
is a small fixed fraction of \(S_+^2S_-^2\).
Otherwise their magnitudes are \(O(n(S_+^2+S_-^2)+n^2)\).
The realness follows by reversing the two signed chords.
After \(\beta\)-averaging (4), the positive term contains (3) and its
negative terms involve
\[
        \frac1p\sum_\beta\|v(\alpha,\beta)\|_2^2
              =\sum_{j\bmod pq}|F_{A_j}(\alpha)|^2 ,
\]
where \(A_j\) is the actual \(pq\)-cell.

For typical prime pairs the number of nonidentical root aliases mod
\(pq\) is \(O(n^{2-a-b+\eta})\), by counting divisors of a fixed nonzero
ordinary root difference before averaging. In regime (1) this is
\(o(n)\) at small enough \(\eta\). Delete all nonsingleton \(pq\)-cells,
leaving \(B\). The extremal \(T_8/|A|^5\) condition and Minkowski retain
\(T_8(B)=(1-o(1))T\). The displayed cell expression for \(B\) is exactly
\(|B|\), at **every phase**, because its full cells are injective.
Multiply the resulting four-distinct inner count by \(|F_B|^4\) and
integrate. The negative error in (4) is \(O(M^\eta n^4)\), by the scalar
fourth moment. It is lower order than \(T/(p q^2)\) by (1).
Ordinary alias averaging for the \(q\)-axis separately also gives
\(O(n^{2-b+\eta})\) distinct \(q\)-pairs for typical \(q\).

## 3. Keep only genuine nonzero reflected defects

At zero \(\ell\), the first two distinct actual \(q\)-matched roots
have \(O(n^{2-b+\eta})\) choices and their nonzero scalar difference
completes the other pair by divisors. The outer zero subtotal costs
\(O(M^\eta n^2)\), hence these terms are negligible.
For nonzero \(\ell\), fix one actual \(q\)-matched chord and one root
of the other. The fourth root is determined modulo \(pq\) by the two
marking conditions, hence supplies at most one actual lift. Thus
there are \(O(n^{3-b+\eta})\) possible marked inner tuples, independent
of the outer score. At each one with nonzero subtotal, outer or
cross-block root repetitions cost only \(M^\eta n\) completions by
the same fixed-score binary and triple divisor cases as in the
[large-pitch square proof](edge-colored-crt-squares-beyond-small-moduli.md#2-keep-the-outer-phases-then-count-their-forbidden-repeats-exactly).
The total \(O(M^\eta n^{4-b+\eta})\) is again lower order.

Finally, if \(d_1=d_2=d\ne0\) exactly, the fixed nonzero \(\ell\)
forces \(d\mid\ell\). At fixed \(d\),
\[
             4\ell/d=2\alpha d^2+3\alpha(s_1^2+s_2^2)
                         +4\beta_0(s_1+s_2)+8\gamma_0 ,
\]
where \(s_i=x_i+y_i\) and \(P(X)=\alpha X^3+\beta_0 X^2+\gamma_0 X+\zeta_0\).
Completing squares gives a prescribed sum of two integer squares,
including the harmless zero case, so there are only \(M^\eta\)
inner tuples at every such \(\ell\). Expose the actual outer four
roots, at cost \(n^4\). This removes the exact length-equality
branch at \(O(M^\eta n^4)\) for each prime pair, lower order by (1).
For a surviving tuple, \(p\) divides the nonzero actual difference
\(d_1-d_2\), and \(q\) divides the nonzero actual \(d_1\); these each
have boundedly many prime factors in the fixed power ranges. This
proves the stated aggregate lower with no multiplicity from reflected
centers, which are determined by the same true roots.

At critical \(M\asymp n^2\), the remaining nonzero normalized length
discrepancy \((d_1-d_2)/(pq)\) has a range shorter than \(n\) by a
power, unlike that in the two ordinary matchings at \(pq\sim n^{2/3}\).
A separate estimate for each candidate discrepancy is inadequate
after summing the actual outer levels. The missing arithmetic input
is an aligned joint bound on the nonzero length discrepancy and the
external score; the exact equality case by itself does not cover it.
