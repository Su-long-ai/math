# One scalar address, binary logarithm slices and a two-sign obstruction

16 December 2026 UTC. **Necessary conditions and a reduction of the
moment count, not a bound on a hot row.** In the
[one-window test](polylog-friable-energy-radial-interpolation.md)
the full moment space on all prime coordinates can be replaced by
polynomially many small archimedean tests and finite congruences.
Even the archimedean tests disappear in a different, two-sign
test. Its rational rank issue has a direct solution; its short
integer rank issue does not. In fact a specific near-integral
polynomial phase always occurs on those records.

## 1. A single scalar for simultaneous powers

Let \(h\ge3\). Set \(H=h/2\) if \(h\equiv2\bmod4\), and \(H=h\)
otherwise. Let \(r\ge2\) and take any finite collection of
nonzero rationals \(z_i\equiv1\bmod h\), with denominators
prime to \(h\). They can have either sign. There is a unique
address
\[
  0\le U_i<H^{r-1},\qquad
          z_i\equiv(1+H)^{U_i}\pmod{H^r}.
\]
Indeed, for \(p^e\Vert H\), expansion of successive \(p\)-th
powers gives
\(v_p((1+H)^m-1)=e+v_p(m)\) for \(m\ge1\).
The first term of the expansion dominates since \(p\) is odd
or \(e\ge2\); raising to a power prime to \(p\) does not change
the valuation. Thus \(1+H\) has order \(H^{r-1}\), the entire
size of the subgroup congruent to 1 modulo \(H\).
In particular these addresses are additive under multiplication,
modulo \(H^{r-1}\). This uses neither a prime-by-prime variable
nor a real logarithm. The single discarded factor of 2 costs at
most \(2^r\) in the modulus.

For integers \(c_i\), a test column \(f_i\in\mathbb Z\), and
\(1\le m\le r\), impose
\[
 \sum_i c_i f_i\binom{U_i}{j}\equiv0\pmod{H^{m-j}}
                   \qquad(0\le j<m).                         \tag{1}
\]
For **every** integer \(a\), positive or negative, this gives
\[
             \sum_i c_i f_i z_i^a\equiv0\pmod{H^m}.           \tag{2}
\]
To see this, choose a positive integer representative \(b_a\)
of \((1+H)^a\bmod H^r\). Expand \(b_a^{U_i}\) around 1:
the terms of degree at least \(m\) vanish modulo \(H^m\);
the others use exactly (1). There is no \(j!\) loss.
One may instead impose exact annihilation of the ordinary
monomials \(f_i U_i^j\) for \(0\le j<m\), since that kills
the binomial polynomials over the rationals.

## 2. Polynomial-size tests for the positive window

Suppose \(z_i>0\) and we have integers \(0\le n_i\le r\),
and \(b,g,\eta\) satisfying
\[
 u_i=\log z_i-b,\qquad |u_i-gn_i|\le |g|\eta,\qquad
 h^{-G}\le |g|\le C,\qquad h^{-G}\le\eta\le1 .
\]
Here \(C,G>0\) are fixed, \(L=\log h\), and \(r\le L^B\)
for fixed \(B>0\). These bounds on the real parameters
include the windows given by genuine separate clumps: the
nonzero log separation of two distinct primitive books of the
same sum is at least a constant times \(h^{-1}\).

Put \(D=\lceil 10(G+1)r\log_2 h\rceil\).
Write \(V_i(T)=\sum_{\ell=0}^D d_{i\ell}T^\ell\) for the
signed binary expansion of \(u_i\) truncated after \(D\)
fractional digits: take the integer part and binary digits of
the absolute value and multiply by its sign. Thus
\[
 |V_i(1/2)-u_i|\le 2^{-D},\quad
 \|V_i\|_1\le D+C(r+1)+1,\qquad
 A_{k,l}(i)=[T^l]V_i(T)^k .
\]
These are expansions of the **individual real records**.
There is no assumption of algebraic independence of log primes.
Use the integer test columns
\[
 f_{j,k,l}(i)=n_i^j A_{k,l}(i),\qquad
  j,k\ge0,\quad j+k<r,\quad 0\le l\le D.                      \tag{3}
\]
In particular \(f_{j,0,0}=n_i^j\).
Take \(M=D+(C+2)(r+1)+2\); all these columns have absolute
entries at most \(M^r\). Impose:

* \(\sum_i c_i f_{j,k,l}(i)=0\) exactly;
* (1) for that column with \(m=r-j-k\).

There are \(O_{C,G}(r^3 L)\) exact rows and
\(O_{C,G}(r^4 L)\) scalar congruences. The latter are
computed in finite rings of at most \(r\log_2 h+1\) bits.
In particular this bound does not count a separate condition for
every mixed digit monomial. Only a coefficient of a **power
of one polynomial** in (3) is used.

Let \(D_0>0\) be rational and a unit at the primes of \(H\),
with \(c_i D_0 z_i\in\mathbb Z\). Set
\[
 T_0=\sum_i |c_i D_0 z_i|,\quad N_0=\sum_i|c_i|,\quad
 C_0=\sum_{n_i=0}c_i,\quad
 t=\max(0,\lceil r-\log_H(T_0 M^r)\rceil).
\]
For \(C_0\ne0\) and all sufficiently large \(h\) we still get
\[
             \log(N_0/|C_0|)+O_C(r)\ \ge\ t\log(1/\eta).    \tag{4}
\]
Thus \(T_0\le h^{(1-\epsilon)r}\) gives
\(t\ge(\epsilon-o(1))r\), exactly the leading-order cost
of the full prime-coordinate test.

### Proof of (4)

If \(j+k<t\), (2) with \(a=1\) and multiplication by \(D_0\)
make \(\sum_i c_i D_0 z_i f_{j,k,l}(i)\) an integer multiple
of \(H^{r-j-k}\). Its absolute value is at most \(T_0 M^r\),
strictly smaller. Hence the weighted tests
\(\sum_i c_i e^{u_i} f_{j,k,l}(i)=0\) hold exactly in this range.

Uniformly for \(j+k<r\),
\[
 \left| n_i^j u_i^k-
       \sum_{l=0}^D 2^{-l} f_{j,k,l}(i)\right|
        \le (r+1) M^r 2^{-D}.                               \tag{5}
\]
Indeed the error of powering the approximation is bounded by
\(k M^{j+k-1}2^{-D}\), with zero error for \(k=0\).
The remaining coefficient tail of \(V_i(T)^k\) at \(1/2\)
costs at most \(M^{j+k}2^{-D}\). The two vanishing statements
therefore imply bounds
\(N_0 e^{O_C(r)}M^r 2^{-D}\) for the sums against \(n^j u^k\),
unweighted for \(j+k<r\) and weighted by \(e^u\) for \(j+k<t\).
The same bound, changing the constant in the exponential, holds
with \(w_i=gn_i-u_i\) in place of \(n_i\), by the binomial theorem.

Expand \(e^{gn_i}=e^{u_i}e^{w_i}\) first in \(w_i\).
For powers \(j<t\) use the weighted bound just obtained.
For \(j\ge t\) expand in \(u_i\), using the unweighted bound
on terms of combined degree \(<r\). All error terms together
cost \(N_0 e^{O_C(r)}M^r 2^{-D}\) by the factorial sums.
The terms with \(j\ge t\) and combined degree at least \(r\)
have absolute sum at most
\[
      N_0 |g|^r \eta^t \exp((r+2)\max(1,C)),
\]
by \(|u_i|\le(r+1)|g|\), \(|w_i|\le|g|\eta\).
The error has the same upper bound up to a factor
\(e^{O_C(r)}\), since \(M^r=h^{o(r)}\) and
\(|g|^r\eta^t\ge h^{-2Gr}\).
On the other hand the exact \(n^j\) tests give
\(\sum_i c_i e^{gn_i}=C_0(1-e^g)^r\); take absolute values and
use \(|1-e^g|\ge|g|e^{-C}\). This proves (4).

## 3. A different test with just two signs and no real digits

Here only the \(r\) congruences (1) with \(m=r,\ f_i=1\)
are needed. Take a fixed compact interval
\(0<c\le\lambda\le C\) and a partition into two groups with
\[
      |z_i-1|\le\epsilon\quad(i\in A),\qquad
      |z_i+\lambda|\le\epsilon\quad(i\notin A)
\]
for \(0<\epsilon\le \min(1,c)/4\). Let \(s\ge1\).
Suppose for each \(-s\le a<s\) there is a rational \(D_a>0\),
a unit at \(H\), such that \(c_i D_a z_i^a\) are integers and
\[
                        \sum_i |c_i D_a z_i^a|< H^r .         \tag{6}
\]
Then, for a constant \(K\) depending only on \(c,C\),
\[
             \boxed{\displaystyle
            \left|\sum_{i\in A} c_i\right|
                          \le (K\epsilon)^s\sum_i |c_i| .}    \tag{7}
\]
In particular the left side, if nonzero, is at least one.
We can take common denominator clearances separately at the
two ends and interpolate the exponents: for example if
\(D_+,D_-\) are positive integers prime to \(H\) making
\(D_+z_i,D_-z_i^{-1}\) integers with these integers and
\(D_\pm\) bounded by \(h^W\), then
\((\sum_i|c_i|)h^{Ws}<H^r\) suffices for (6).

Indeed (2) and (6) give \(\sum_i c_i z_i^a=0\) for every
\(-s\le a<s\). Put
\[
 P(Z)=Z^{-s}(Z+\lambda)^s
     \sum_{\nu=0}^{s-1} (Z-1)^\nu [T^\nu]
                   \frac{(1+T)^s}{(1+\lambda+T)^s}.
\]
This Laurent polynomial has exponents in \([-s,s-1]\).
On the negative cluster it has absolute value at most
\((K\epsilon)^s\) by the displayed factor. On the positive
cluster \(P-1\) has the same upper bound. In detail, the
coefficients of the truncated series are bounded by \(K_1^s\)
by binomial expansion, since
\(\binom{s+\nu-1}{\nu}\le 4^s\) for \(0\le\nu<s\).
The polynomial \(Z^s(P-1)\), expanded in \(Z-1\), has
coefficient norm at most \(K_2^s\) and its first \(s\)
coefficients vanish by construction. The inverse powers of
\(Z\) cost at most \(K_3^s\) on both clusters.
Pairing \(P\) with the \(c_i\) proves (7).

For a true primitive smooth row we may use a **single** real
clump \(\log(x_j/y_j)=\log\lambda+O(h^{-\delta})\),
with \(\delta>0\) fixed below the row-size exponent, by ordinary
pigeonholing. Use signed integers \(b_j\) with \(\sum|b_j|\le R\)
and \(\sum b_j\in\{0,1\}\), and form the record
\[
                z=\prod_j(-x_j/y_j)^{b_j}.
\]
Always \(z\equiv1\bmod h\). For \(R=h^{o(1)}\) the two signs
give the two clusters above with
\(\epsilon=O(Rh^{-\delta})\).
Even the simple list \(1,-x_1/y_1,\dots,-x_N/y_N\) gives
\(W=O(\sqrt L)\), by taking the lcm in each role: each prime
up to \(O(L^{3/2})\) costs \(O(L)\) in general, but in the
private row the variable factors are squarefree, and the two
fixed coefficients each have log at most \(L\). Thus the
lcm logs are \(O(L^{3/2})\), by Chebyshev, and the ratios
are bounded.

On this simple list the **rational** issue for the exact scalar
powers is settled. If \(4\le r\le N\) and \(h\) is large, all
addresses are distinct: equality would make an integer difference
of cross products of absolute value \(\le2h^2\) divisible by
\(H^r\). The negative entries supply \(r\) distinct addresses,
so a polynomial of degree \(<r\) vanishing on them must vanish
also at the address of 1. The indicator of 1 is therefore not
in the polynomial row span. Clearing denominators yields an
integer kernel vector nonzero there. This does not control its
height. With \(r\gg W\), \(s=\lfloor r/(3W)\rfloor\), and
\(\sum|c_i|\le h^{r/3}\), (6) holds, so (7) forces an
exponential lower bound on the required relative height.

## 4. An actual near-integral dual phase

A degree or exact-rank argument alone cannot rule out a
modular polynomial closely approximating a prescribed multiple
of this indicator. In fact for every real \(\theta\) there is
such a polynomial. Assume for this paragraph that each
\(D_a\) in (6) makes **all** \(D_a z_i^a\) integral,
irrespective of the coefficients \(c_i\), and put
\(B_*=\max_{a,i}|D_a z_i^a|\). Write the above Laurent polynomial
as \(\sum_a q_a Z^a\). For each \(a\) let \(m_a\) be a nearest
integer to \(\theta q_a H^r/D_a\). Define
\[
 F_\theta(U)=H^{-r}\sum_a m_a D_a
           \sum_{j<r}\binom{U}{j}(b_a-1)^j.
\]
For clarity take the \(D_a\) to be **integers** here.
By the same expansion as in (2), modulo one the value at \(U_i\)
is exactly \(\sum_a m_a D_a z_i^a/H^r\). Thus
\[
 \left\|F_\theta(U_i)-\theta{\bf1}_{i\in A}\right\|_{\mathbb R/\mathbb Z}
       \le |\theta|(K\epsilon)^s+s B_*/H^r .                  \tag{8}
\]
The binomial coefficient of order \(j\) has denominator
dividing \(H^{r-j}\), as needed for pairing with (1).
In particular even if the actual \(U_i\)'s occupy many residues
at the first prime-adic digit, an argument based solely on the
impossibility of a near-integral ridge phase at the precision
of (8) would be wrong. The phase is part of the arithmetic
structure, not a consequence of an arbitrary selector theorem.

[Exact replay](../experiments/polylog_friable_scalar_window.py)
tests the single address on composite moduli, integer digit slices,
the mixed divisibilities and both Laurent clusters, including
the dual phase. The finite tests do not settle the short-selector
problem or the energy estimate.
