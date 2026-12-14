# All eight positions: an adaptive polynomial fibre costs the fifth scale plus a prime-bank error

**PROVED without hereditary, near-sixth, low-fold, spacing, or residue
injectivity assumptions.** This is a cap on additional polynomial
conditions, not a supply of such conditions. The unrestricted scalar
eighth moment is **open**.

Let \(f\) be a fixed integral cubic, \(A\subset[-M,M]\cap\mathbb Z\),
\(n=|A|,\ M\le n^C\), and \(\Omega\) the \(T\) ordered true integer
octets
\[
                \sum_{j=1}^8\epsilon_j f(x_j)=0
\]
with four signs each way. Let \(d\ge3\) be fixed. At each large
prime \(\ell\) put
\[
 B_\ell=\max_{\mathbf Q,c}
     \#\Big\{\omega\in\Omega:
        \sum_{j=1}^8\epsilon_j Q_j(x_j)=c\bmod\ell\Big\},              \tag{1}
\]
where \(c\) and **all eight** polynomials of degree \(\le d\) may
be chosen after seeing \(\ell\). We exclude exactly the gauge
\(Q_j=a f+b_j\) for a **common** \(a\in\mathbb F_\ell\) and arbitrary
constants \(b_j\). This exclusion is necessary, and separate slopes
are not excluded.

## 1. Statement and consequences

For any bank \(\mathcal P\) of \(m\ge1\) primes in \([P,2P]\),
\(n\le P\le n^{O(1)}\),
\[
 \boxed{\quad
            \frac1m\sum_{\ell\in\mathcal P} B_\ell
                    \le n^{o(1)}
                        \left(n^5+\frac{n^6}{m}
                                  +\frac{T}{m^{1/(d-1)}}\right).
       \quad}                                                        \tag{2}
\]
The same holds with \(P\asymp n\) at the lower end. For the full
dyadic bank the right side is \(n^{5+o(1)}+T P^{-1/(d-1)+o(1)}\).
In particular:

* At \(d=3,\ P\asymp n\) almost every prime admits **no** such fibre
  larger than \(n^{5+o(1)}+T n^{-1/2+o(1)}\). This is the absolute
  fifth scale if \(T\le n^{11/2+o(1)}\), not unconditionally there.
* At \(d=3,\ P\asymp n^2\) the cap is \(n^{5+o(1)}\)
  unconditionally, using \(T\le n^{6+o(1)}\). The same holds at
  \(P\asymp n^{d-1}\) for fixed \(d\).
* Under \(T\ge n^{5+\delta}\) and \(P\asymp n\), every prime-adaptive
  **global** menu of \(n^{o(1)}\) such tests captures at most
  \(n^{-\min(\delta,1/(d-1))+o(1)}\) of the original mass on a
  typical prime. A bounded complex marking of the same octets,
  including a true real displacement, is controlled in absolute
  value on these fibres with normalization by **\(T\)**, not by
  the possibly smaller signed total.
* For a fixed non-gauge test \(L=\sum\epsilon_j Q_j(x_j)\) at a
  good prime and any fixed marking of modulus at most one,
  \[
    \sum_{a\bmod\ell}
       \left|T^{-1}\sum_{\omega\in\Omega}c_\omega e(a L/\ell)\right|^2
                          \le \ell B_\ell/T
  \]
  by orthogonality. Thus a complete line of subpower-high responses
  loses a power under any fixed excess. Unlike the
  [seven-slot test](original-retuned-octet-grid.md), this conclusion
  permits **no slot at all** to be fixed. It does not bound every
  high point individually, or allow the direction itself to change
  with the tooth \(a\).

Here and below \(n^{o(1)}\) allows constants depending on \(f,C,d\)
and any positive exponent tolerance. The almost-all claims follow
by Markov with a slowly growing loss. There is no union bound over
the polynomial coefficients.

## 2. The two measures on the frequency pair

Write \(e(t)=\exp(2\pi it)\), \(F(u)=\sum_A e(uf(x))\), and use
probability measure on \((u,a)\in\mathbb T\times\mathbb F_\ell\).
Let
\[
 G_j(u,a)=\sum_{x\in A}e(uf(x)+a Q_j(x)/\ell),\quad
 Z_\ell=\sum_{r\bmod\ell}|A_r|^2,\qquad
 A_r=\{x\in A:x\equiv r\bmod\ell\}.
\]
By the prime-divisor count on the nonzero raw differences,
\[
                   \mathbb E_\ell Z_\ell\ll_C n+n^2/m .               \tag{3}
\]
Orthogonality of the real frequency enforces the **integer** equality
and the discrete frequency enforces (1). Up to conjugations and
a unit phase, the integrand counting that fibre is the product
of the eight \(G_j\).

Call a slot straight if \(Q_j=\alpha_j f+\text{constant}\) in
the field. All nonstraight slots have \(\int |G_j|^8\le U_\ell\)
from [the moving annihilator lemma, (3)](../notes/original-uniform-plane-direction-sieve.md#3-the-common-one-letter-direction).
If a straight slot of slope \(\alpha\) is present, change the
continuous variable to \(u'=u+\alpha a/\ell\) without changing
the product measure. Its factor has absolute value \(|F(u')|\).
For any slot not straight of that same slope the remaining
polynomial \(Q_j-\alpha f\) is nonconstant. At **each** \(u'\),
\[
                 \mathbb E_a |G_j|^2\le d Z_\ell,                     \tag{4}
\]
by collecting equal residual readings (at most \(d\) residue
classes per value) and Cauchy. This argument does not pretend
two continuous and discrete diagonal directions give independent
real Haar frequencies.

Use \(T_k=\int |F|^k\). We have \(T_4\le n^{2+o(1)}\):
a nonzero \(f(x)-f(y)\) fixes a divisor \(x-y\), then a quadratic
in \(y\); zero has \(O(n)\) pairs. Thus \(T_k\le n^{k-2+o(1)}\)
for \(k\ge4\).

## 3. Small or large straight classes

If every straight class has at most four slots, pair each straight
slot with a different slope or with a nonstraight slot, disjointly.
For instance list the straight classes consecutively, then the
others, and pair positions four apart; dissolve pairs containing
no straight slot. Every retained pair satisfies
\[
       \int |G_iG_j|^4\le T_4\, n^2 d Z_\ell
                                   \le n^{4+o(1)} Z_\ell.
\]
Indeed take the straight member as baseline and use (4), bounding
two powers of the other member trivially. Use Hölder with exponent
four on pairs and eight on unpaired slots. The result is at most
\(\max(n^{4+o(1)}Z_\ell,U_\ell)\), enough by (3) and the moving
annihilator lemma.

For a straight class of size \(s=5,6\), use its common baseline,
Cauchy on two of the remaining factors in (4) and the trivial bound
on the others. The result is at most
\(T_s n^{6-s}d Z_\ell\le n^{4+o(1)} Z_\ell\).

For \(s=7\) the remaining slot must lie in at most \(d\) raw
residue classes. It is important not to pay a worst-case raw cap
for every root. Let \(a_x\) be the number of octets in which that
slot is \(x\), so \(\sum a_x=T\) and \(a_x\le T_7\le n^{5+o(1)}\)
by integrating the other seven factors. For
\(b_r=\sum_{x\in A_r}a_x\),
\[
 b_r^2\le n^{5+o(1)} b_r+
       \sum_{x\ne y:\,x\equiv y\bmod\ell}a_xa_y .
\]
The second term has bank average \(O_C(T^2/m)\) by prime divisors.
Taking a square root on that term after solving the quadratic and
averaging gives \(\mathbb E_\ell\max_r b_r\le
n^{5+o(1)}+O_C(T/\sqrt m)\). One may sum over all eight choices
of the exceptional slot. Since \(d-1\ge2\), this is enough. An
eight-member straight class is exactly the excluded gauge. All
bounds hold for the maximizing test at each prime, proving (2).

## 4. Integer counterpart and limitation

For a second true integer equality of the same form, with fixed
degree integral \(Q_j\) and not a common rational slope modulo
constants, the count is always \(n^{5+o(1)}\) **or smaller**.
Repeat the proof with the second frequency real. Every nonstraight
slot uses [the uniform planar estimate, (1)](../notes/original-uniform-plane-direction-sieve.md#1-a-uniform-second-reading).
For a rational straight slope \(\alpha\), first subtract the
same \(\alpha f\) in all slots using the true equality, clearing
denominators in the whole second equation. Orthogonality in the
second frequency now gives \(O_d(n)\) in (4) since any remaining
nonconstant polynomial takes a prescribed integer value at
most \(d\) roots. The same pair and star bounds apply. For seven
straight slots at one slope there are at most \(d\) roots in
the last, each costing \(T_7\).

A condition such as imposing a different polynomial in the target
each time the **source** four-tuple changes is not a global menu
in (2). Nor is a product of readings belonging to different slots
an additive polynomial test. These are real restrictions: the
[secant decoder](original-two-true-secant-readings-fifth-scale-decoder.md)
has moving source-dependent coefficients. The next test is to see
whether substantial excess forces a bounded family of common
directions, or to exploit the resulting lower bound for the number
of different moving tests without a per-source union bound.

[Regression](../experiments/original_full_eight_polynomial_fibres.py)
checks the nonzero determinant accounting on genuine octets, the
pairing, the exceptional-slot distinction, the score gauge and
true finite fibres at a fifth-scale example. These checks do not
stand in for the asymptotic argument.
