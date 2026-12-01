# Cubic-modulus large sieve pays all third-and-higher score valuations

Let \(|A|=n\) in a physical interval of length \(O(M)\), with
prime band \(p\asymp P\asymp M^{1/4}\). We count pairs of
distinct actual signed triples of the same nonzero pure score
\(L=X^3+Y^3+Z^3\), sharing a genuine large-centroid degree-nine
chart of pole pattern \((6,8,9)\), matching coordinatewise
modulo \(p^2\) at a regular prime. We assume the actual signed
roots are units there. The subclass \(p^3\mid L\) has
contribution
\[
                        O_\eta\big(M^\eta(n^3+n^2M^{71/144})\big).
\]
In particular it is paid at critical density \(n\asymp M^{1/2}\),
with a strict margin in the ordinary incidence-nonexceptional
term. The proof averages across primes on the actual root
set before using any chart equation. There is no condition
on the chart's normalization height or reduction type.

## 1. Aggregate count of truthful source triples

Enlarge to the fixed finite signed root union \(A\cup(-A)\)
if useful, retaining size \(O(n)\) and interval length
\(O(M)\). Put \(m_p(r)=|\{x\in A:x\equiv r\bmod p^3\}|\)
for these signed roots. For \(S(\alpha)=\sum_{x\in A} e(\alpha x)\),
finite orthogonality gives
\[
                \sum_r m_p(r)^2
                   =p^{-3}\sum_{a\bmod p^3}|S(a/p^3)|^2.
\]
The terms with \((a,p)=1\) are controlled by
[Zhao's original power-modulus large sieve, Theorem 3 (5.2)](https://arxiv.org/pdf/math/0508125).
For general complex coefficients on an interval of length \(N\),
the \(k=3\) bound in that theorem, with \(\kappa=2^{3-1}=4\), is
\[
 \sum_{q\le Q}\ \sum_{\substack{a\bmod q^3\\(a,q)=1}}
       |S(a/q^3)|^2
 \ll_\eta M^\eta
       (Q^4+N Q^{3/4}+N^{3/4}Q^{7/4})\sum_x|a_x|^2
\]
in our polynomial range \(N,Q\ll M^{O(1)}\). Use \(Q\asymp P\)
covering the prime band, \(N\asymp M\asymp P^4\), and
\(\sum_x|a_x|^2=O(n)\). After dividing by \(p^3\asymp P^3\)
this contributes \(O_\eta(M^\eta nP^{7/4})\).

The nonzero \(a\)'s with \((a,p)>1\) give reduced fractions
with denominators \(p^2\) or \(p\), no multiplicity per
fixed denominator and numerator. The classical additive
large sieve for all reduced fractions of denominator
\(O(P^2)\) controls their total by \(O((M+P^4)n)\) before
division, so \(O(nP)\) afterwards. The zero fractions give
\(O(n^2P^{-2})\) in total, with each prime kept separately
at this step. Thus
\[
            \sum_{p\asymp P}\sum_r m_p(r)^2
                  \ll_\eta M^\eta nP^{7/4}+n^2P^{-2}.       \tag{1}
\]
The Fourier phases in (1) are frequencies of **ordinary**
actual roots, not their cubic scores of much larger diameter.

For a fixed prime define \(W_p(b)\) to count actual unit
roots with \(x^3\equiv b\bmod p^3\). The unit cube map has
at most three residue preimages, by the unit derivative
or the kernel of exponentiation on units. Cauchy therefore
gives \(\sum_b W_p(b)^2\le3\sum_r m_p(r)^2\). For each \(b\),
\(\sum_c W_p(c)W_p(-b-c)\le\sum_c W_p(c)^2\).
Consequently the number of actual unit triples with
\(p^3\mid L\) is at most \(O(n)\sum_r m_p(r)^2\).
Summing (1), the marked source mass is at most
\[
                    O_\eta(M^\eta n^2P^{7/4}+n^3P^{-2}).
                                                               \tag{2}
\]
This includes all higher valuations without a further sum,
and does not discard diagonal root residues.

## 2. Partner cost and critical exponents

At each nonexceptional actual source choose one of its bounded
genuine shared curves from the
[one-place incidence](one-place-elliptic-triple-incidence.md).
As in the
[high valuation budget](sheared-degree-nine-high-score-valuation-budget.md),
\((z,t)\) is a birational degree-nine plane projection because
its pole degrees 8 and 9 are coprime, and each physical lift
has at most three choices for \(s\) by the score cubic.
At fixed source, prime and curve, the truthful \(p^2\) target
cell gives integer projected digits of width \(O(1+M/p^2)\).
The coefficient-uniform
[Bombieri–Pila Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf)
therefore costs \(O_\eta(M^\eta M^{1/18})\) points. This
fixed-cell upper bound does not require good reduction or
any of the finer local determinant hypotheses.

Multiplying by (2), the resulting \(n^2\) exponent in \(M\)
is \(7/16+1/18=71/144=1/2-1/144\); the \(n^3\) term there
has \(M\) exponent \(-1/2+1/18<0\). The \(O(n^2)\)
incidence-exceptional actual sources cost
\(O_\eta(M^\eta n^3)\) by the usual exact fixed-score
partner count and prime divisors of a nonzero real gap.
This proves the assertion. It leaves true critical
valuation \(v_p(L)=2\) untreated; replacing \(p^3\) by
\(p^2\) in (1) does not give the same power margin.

## 3. Supercritical native bands

The same argument covers every band
\(M^{1/4}\ll P\ll M^{1/2}\) at critical root density.
Before substituting the critical prime exponent, the
nonzero-frequency source factor in (2) is
\[
 M^\eta n^2\big(P+M P^{-9/4}+M^{3/4}P^{-5/4}\big).
\]
The classical lower-denominator factor \(M/P^3+P\) is
absorbed. The partner factor is \(M^\eta(1+M/P^2)^{1/9}\).
Writing \(P=M^\gamma\), up to band constants, the resulting
three exponents attached to \(n^2\) are
\[
    \frac19+\frac{7\gamma}{9},\qquad
    \frac{10}{9}-\frac{89\gamma}{36},\qquad
    \frac{31}{36}-\frac{53\gamma}{36}.
\]
The first increases to \(1/2\) at \(\gamma=1/2\);
the other two decrease from \(71/144<1/2\) at
\(\gamma=1/4\). Thus the marked cost stays
\(O_\eta(M^\eta n^3)\) for \(n\asymp M^{1/2}\)
over all these bands. If \(p^2\) exceeds the whole
physical gap interval, no distinct marked pair exists.
