# Retuned native tests of the actual matched octets

**PROVED under the hypotheses in each part.** In the first bound the
quadratic and linear frequencies can be chosen on the **same** prime
as the cubic one, independently in seven different positions of the
octet. In the second a real linear frequency can instead be retuned
without discretizing it. The third combines the two kinds of retuning
in the critical low-fold model. None of these counts rules out one
prescribed high tooth. The unrestricted scalar eighth moment is
**open**.

Let \(A\subset[-M,M]\cap\mathbb Z,\ |A|=n,\ M\le n^C\) for fixed
\(C\), and let \(f\) be a fixed integral cubic. As in the
[covering lemma](../notes/original-octet-gram-cover.md), assume
\(T(B)\le T(|B|/n)^p,\ 4<p<8\) for all \(B\subset A\), where \(T\)
is the original cubic eighth moment. One may always select an
indicator ratio maximizer before starting an excess argument. All
octet tests below use **that same alphabet** and its actual integer
equality \(\sum_{j=1}^8\epsilon_j f(x_j)=0\) with four signs each
way. A marking \(|c_\omega|\le1\) may depend on the prime, the
entire octet, a selected real displacement, etc., but stays fixed
across the frequencies being counted. All \(n^{o(1)}\) assertions
are in the fixed-exponent sense, with losses allowed to decrease
sufficiently slowly. The set of good primes can be taken independently
of the marking and all choices of frequencies.

## 1. Simultaneous tests on up to seven positions

Fix \(\ell\asymp n^{\tau+o(1)}\) prime, \(0<\tau\le1\).
For almost all such primes the number of tuples of polynomials
\(Q_1,\ldots,Q_7\) over \(\mathbb F_\ell\) of degree at most a
fixed \(d\), **zero constant terms**, satisfying
\[
 \left|T^{-1}\sum_{\omega}c_\omega
     e\bigg(\frac{\sum_{j=1}^7\epsilon_j Q_j(x_j)}\ell\bigg)\right|
                  \ge n^{-o(1)}
\]
is at most \(n^{o(1)}\). Any slot can be left fixed. Equivalently
one may allow the eighth slot its own varying multiple of \(f\)
and subtract that same multiple on every slot before counting,
with \(d\) enlarged to at least three. This is a count **modulo**
that unavoidable freedom and constants. No balanced assignment of
the seven varying positions is required.

More generally let \(N=\ell^h\), \(h\ge1\) fixed. The same result
for coefficient tuples modulo \(N\) holds whenever
\[
                   K_N=\frac{N}{n^2}\sum_{r\bmod N}|A_r|^2
                              \le n^{o(1)},                          \tag{1}
\]
where \(A_r=\{x:x\equiv r\bmod N\}\) in \(A\). For \(h=1\),
the mean of the sum over \(\ell\) in a dyadic prime interval
\([P,2P]\) is \(O_{C,\tau}(n+n^2\log n/P)\): count the prime
divisors of each nonzero difference. Thus (1) is typical, with
\(K_N\ll \log^2 n\) outside a vanishing fraction if \(P\ll n\).
For higher powers at \(h\tau\le1\) see §3 for a sufficient hypothesis;
(1) is not being inferred from the first-digit calculation.

To prove the assertion, choose one slot and one representative
high test for each of its \(m\) different polynomial readings.
On the complete residue system the unit vectors
\(N^{-1/2}(e(Q_i(r)/N))_{r\bmod N}\) have off-diagonal inner
products \(O_d(\ell^{-1/2})\). Indeed reduce a difference by its
common coefficient power of \(\ell\). At residual depth one use
the [additive Weil bound, Lemma 2.1](https://arxiv.org/pdf/2607.21259#page=4).
At residual depth \(j\ge2\), summing over the last digit
\(r=r_0+b\ell^{j-1}\) vanishes unless the derivative is zero
modulo \(\ell\). This costs at most \(d-1\) classes because
\(\ell>d\) and there is a unit nonconstant coefficient. For any
fixed one of the \(m\) readings \(Q'\), Bessel with the row-sum
bound on that Gram matrix gives
\[
  \frac1m\sum_i\left|\frac1n\sum_x
             e((Q_i(x)-Q'(x))/N)\right|^2
         \le K_N(1/m+O_d(\ell^{-1/2})).
\]
The other six slots can be different in every representative.
Apply [the seven-slot comparison, (5)](../notes/original-octet-gram-cover.md#4-up-to-seven-independently-retuned-slots)
and average in \(Q'\). This yields \(m\le n^{o(1)}\), hence the claim
by taking the product over the seven slots. At fixed threshold and
\(K_N\ll\log^2 n\) the total cost is only polylogarithmic.

In particular **uniformly in the coefficients and in the prescribed
residue**, for \(h=1\) a nonconstant constraint
\(\sum_{j=1}^7\epsilon_j Q_j(x_j)=a\bmod\ell\) carries at most
\(n^{-c}T\) octets, \(c=c(p,d,\tau)>0\), on those good primes.
The same holds after removing a common multiple of \(f\) as above.
In fact use its indicator as the fixed marking: all \(\ell\)
multiples then have the same absolute response, the mass in question.
If it is at least \(n^{-c}\), (1) of the covering lemma with the
changed constant of §4 gives a lower \(> n^{-\tau/4}\) in a varying
slot for sufficiently small \(c\), contradicting the Bessel upper.
This argument works for every prime power satisfying (1) if at
least one coefficient in a varying slot is a unit.

## 2. Per-tooth real compensation at generic moduli

Here additionally \(M\le n^{2+o(1)}\). Use the balanced indexing
\(f_1+f_2-f_3-f_4=f_5+f_6-f_7-f_8\) and put
\[
     (R,S,D)=\sum_{j=1}^4\epsilon_j(x_j,x_j^2,f(x_j)),
       \quad(\epsilon_1,\ldots,\epsilon_4)=(+,+,-,-).
\]
For \(P=n^{\tau+o(1)},\ 0<\tau\le2\), almost every prime
\(\ell\in[P,2P]\) satisfies
\[
 \#\left\{a\bmod\ell:\ \sup_{u\in\mathbb T}\left|
      T^{-1}\sum_\omega c_\omega e(u R+(t_0+a/\ell)D)\right|
                   \ge n^{-o(1)}\right\}\le n^{o(1)}.                \tag{2}
\]
This is uniform in \(t_0\) and in every fixed marking. Further one
may put \(v S\) in the phase and take the supremum over
\(v=b/q,\ b\bmod q\), for almost every **independent** pair of
primes \(\ell,q\) with \(q\asymp n^{\beta+o(1)},\ 0<\beta\le2\).
The exceptional set is measured on the product. Dependence such as
\(q=\ell\) is not justified by this part.

Here is the proof, giving the two different costs of the lower row.
Use \(Y=(x,x^2\bmod q,f(x))\) or omit the square label and put
\(q=1,\ \beta=0\). Let \(\nu\) be the actual unmarked probability
law of \((R,S\bmod q,D)\), with marked version \(\nu_c\).
For each small fixed \(\epsilon>0\) there is a sufficiently large
**fixed** integer \(s\) so that, outside a vanishing fraction of
the quadratic moduli,
\[
                  \|\nu^{*s}\|_2^2\le n^{-4-\beta+\epsilon}.          \tag{3}
\]
Indeed the [four true chords, (8)](original-zero-raw-four-chords.md#5-arbitrary-linear-compensation-and-high-moments)
give an independent root collision on \((x,f)\) at sufficiently
large fixed order \(k\) of at most \(n^{-4+\epsilon/4}\).
For the joint collision where the true square defect is also zero
use [the three-coordinate estimate at order six](original-return-bridge-bounded-pte.md#3-quantitative-start-including-coarse-third-readings)
and monotonicity with \(k\ge6\), giving \(n^{-6+o(1)}\).
A nonzero square defect at order \(k\) admits a random \(q\) with
probability at most \(n^{-\beta+o(1)}\). Markov and
[the actual return comparison, (5)](../notes/original-balanced-octet-return-operator.md#3-many-independent-octets-arbitrary-fixed-markings)
with \(K=1\), independent word length \(k\), and walk length \(2s\)
prove (3) with room. In particular \(s\) is chosen after
\(\epsilon\), not after the amplitude loss.

Write \(m_r=\sum_d\nu^{*s}(r,d)\), with \(r\) the entire lower
reading. At most \((8sM+1)q\) readings occur. The part with
\(m_r<n^{-2-\beta-\epsilon}\) has mass at most \(n^{-\epsilon+o(1)}\),
also in absolute value for all marked phases. For the other rows
Cauchy with weights **\(m_r\)** bounds the squared modulus of the
retained portion of the \(s\)-th power by
\[
 \sum_{r\ {\rm kept}}\frac1{m_r}
    \left|\sum_d\nu_c^{*s}(r,d)e((t_0+a/\ell)d)\right|^2 .
\]
The bound is uniform over every lower character, even one chosen
after the tooth. Sum in \(a\) and use absolute majorization after
orthogonality. The resulting positive budget is
\[
  \ell\sum_{r\ {\rm kept}}\frac1{m_r}
     \sum_{d\equiv d'\bmod\ell}\nu^{*s}(r,d)\nu^{*s}(r,d').
\]
For \(d=d'\) this is \(\le n^{\tau-2+2\epsilon+o(1)}\) by (3).
For \(d\ne d'\) its average in \(\ell\) is
\(\le n^{o(1)}\sum_r m_r=n^{o(1)}\), by polynomial height and
the prime divisor count. This is why the off-diagonal comparison
does **not** pay the full raw support size. Markov proves (2)
with any prescribed small exponent loss, since at a high tooth the
retained \(s\)-th power still has modulus \(n^{-o(1)}\). Let that
loss tend to zero. The bound also holds for typical integer leading
moduli, by the usual divisor bound at polynomial height.

## 3. Same-prime combinations at low fixed-fold growth

In this part assume that for the true scores \(B=f(A)\),
\[
                          |jB|\le n^{2+o(1)}\quad(j\text{ fixed}).    \tag{4}
\]
For almost every \(\ell\asymp n^{\tau+o(1)}\), \(h\ge1\) fixed,
\(N=\ell^h\), we have simultaneously at each fixed \(l\)
\[
          |(lB-lB)\cap N\mathbb Z|
                    \le n^{\max(2-h\tau,0)+o(1)} .                   \tag{5}
\]
Indeed \(|2B|, |B-B|\ge n^{2-o(1)}\) by the nonzero binary
difference divisor bound and bounded score multiplicity. Apply
Ruzsa's triangle with intermediate set \(-2B\) to see that
\(|jB-jB|\le |(j+2)B|^2/|2B|\). Thus \(B-B\) has exponent two
and small doubling. Use the
[typical prime-power theorem](original-typical-prime-powers-by-physical-extrapolation.md)
on \(B-B\), then add one representative of each occupied residue
to the set on the left of (5). This gives (5). No reduction of
a digit address is used.

If \(h\tau\le1\), this gives (1) even without the critical-height
assumption: \(x\equiv y\bmod N\) forces \(f(x)-f(y)\in N\mathbb Z\).
The zero score difference costs \(O(n)\); every other difference in
(5) costs \(n^{o(1)}\) actual pairs.

With \(M\le n^{2+o(1)}\), take **any** fixed \(h\tau\le2\),
and, on the *same* good prime, \(q=\ell\) if \(\tau\le2\).
Then (2) holds with the leading grid of denominator \(N=\ell^h\)
and with both arbitrary real \(u\) **and** arbitrary \(v=b/\ell\)
at each tooth. Indeed (3) applies at \(q=\ell\) by its own
one-prime proof. For every lower row the off-diagonal and diagonal
together cost at most \(n^{2-h\tau+o(1)}\) times the true diagonal
by (5) with \(l=4s\): the allowed differences are in that kernel,
and for each difference use Cauchy on the translated row.
Sum over all lower rows using ordinary Cauchy on at most
\((8sM+1)\ell\) rows. The total budget is at most
\[
            N(8sM+1)\ell\ n^{2-h\tau+o(1)}
                         \|\nu^{*s}\|_2^2
                        \le n^{\epsilon+o(1)} .
\]
There is no independence assumption between two copies of this prime.
In particular \(\ell\asymp n,\ h=2\) is allowed. Condition (4)
does not follow from an arbitrary fixed excess over \(n^5\).

## 4. What these tests do not eliminate

Even a first-digit compensation chosen on **one special prime**
need not be harmless. For \(\ell\) prime, \(n=\ell\), take
\(x_i=i+\ell[i^3]_\ell\) for \(1\le i\le\ell\), with least residues,
and \(f(x)=x^3\). The residues of the actual roots modulo \(\ell\)
are a full system, whereas for \(u_a=-a/\ell^2\)
\[
                  a x_i^3/\ell+u_a x_i\equiv -a i/\ell^2\pmod1 .
\]
Thus for \(0\le a\le\ell/100\) the real part of the normalized
balanced readout with the **true integer** octets is at least
\(\cos(4\pi/100)\), simply by bounding every term.
This example tests a single-prime, free-linear argument using only
good raw residue counts. It asserts neither hereditary excess nor
(4), and the real compensation is not a first-digit phase in §1.
The [finite regression](../experiments/original_retuned_octet_grid.py)
also tests a fifth-scale true dilation.

The next falsifiable test is to force two or more *incompatible*
coherent readings on a large set of distinct native teeth, with
one fixed marking, from actual excess. A single nonzero central
coefficient, a different mask per tooth, or a kernel bound on just
a proxy scoring rule does not supply this.
