# A fully non-smooth obstruction to a Gaussian-first-moment upgrade

18 December 2026 UTC. **Every root below has a prime factor
larger than the smoothness cutoff. This is not a counterexample to
S01.** It isolates the need for actual smooth multiplicative
support in a passage from the [Gaussian first moment](polylog-friable-energy-gaussian-good-small-moduli.md)
to a second moment at the same integer sum.

Put \(y=(\log T)^{3/2}\). There exist stocks \(A\) of even
integers in \([T,2T]\), \(|A|=T^{1/3+o(1)}\), for which:

* Every actual progression of \(J\) terms contains at most
  \(J^{1/3}T^{o(1)}\) roots of \(A\).
* For every nonprincipal \(\chi\bmod q\) with
  \(q\le \exp((\log T)^{1/2})\), and \(W(x)=\exp(-\log^2 x)\),
  \[
    \left|\sum_{n\in A} W(n/H)\chi(n)\right|
      \le T^{1/3-13/600+o(1)}                               \tag{1}
  \]
  uniformly in \(H>0\). In particular this power saving exceeds
  \(1/50\), even with uniformity over every fixed-size product
  of the primes at the original cutoff.
* There is a high prime \(q_0\asymp y\) and a nonprincipal
  character \(\chi\bmod q_0\) such that, with \(w(n)=W(n/T)\),
  \[
    \sum_s\left|\sum_{\substack{a+b=s\\a,b\in A}}
                       w(a)w(b)\chi(a)\right|^2
        \gg \sum_s\left|\sum_{\substack{a+b=s\\a,b\in A}}
                       w(a)w(b)\right|^2
        \ge T^{0.80-o(1)} .                                 \tag{2}
  \]
  The two sums in (2) use the same true integer \(s\). The
  first inequality would still give a large positive total
  after removal of the literal diagonal and swapped terms,
  whose total absolute size is \(O(|A|^2)\).

## 1. The two real height scales

Set \(Q=\lfloor T^{13/100}\rfloor\). Fix an odd prime
\(q_0\asymp y\), and an integer \(M\asymp 4Q\) divisible by
\(q_0\), with \(M>2Q\). Fix also a prime \(\ell\in(2y,3y)\).
Use \(X=T/(2\ell M)\). At coarse height \(X\) take a stock \(B\)
in \([1.2X,1.3X]\), of size \(X^{1/3+o(1)}\), satisfying the
AP cap \(J^{1/3}X^{o(1)}\), and with \(E(B)\ge
X^{4/3-.41-o(1)}\). This is the
[random-coefficient digit construction](polylog-friable-energy-exact-shared-denominator-obstruction.md#1-a-single-digit-stock-before-translation)
with digit inventory exponent \(0.40\) and a sufficiently
large fixed digit alphabet: the sumset exponent can be made
less than \(0.41\); thinning gives size \(X^{1/3+o(1)}\).
Translation places the stock in the stated interval.

For fine offsets \(C\subseteq\{1,\ldots,Q\}\) take independent
Bernoulli choices of density \(Q^{-2/3}\), optionally forcing
\(1\in C\). Then \(|C|=Q^{1/3+o(1)}\). The following uniform
concentration events can be imposed simultaneously.

1. For every modular AP prefix modulo \(M\) with \(J\)
   **distinct** residues, \(C\) meets its offsets at most
   \(J^{1/3} T^{o(1)}\) times. Indeed \(J\le M\asymp Q\), its
   expected count is at most \(1+JQ^{-2/3}\ll 1+J^{1/3}\),
   and there are only polynomially many such prefixes.
2. For \(q\le\exp((\log T)^{1/2})\), nonprincipal \(\chi\bmod q\),
   and any shift \(t\bmod q\), one has
   \(\left|\sum_{c\in C}\chi(t+c)\right|\le Q^{1/6}T^{o(1)}\).
   The complete-period mean is zero, so the expectation is
   \(O(1+qQ^{-2/3})\). The variance is \(O(Q^{1/3})\).
   Bernstein on real and imaginary parts and a union bound
   over \(\exp(O((\log T)^{1/2}))\) choices give the stated
   uniform estimate.
3. For the selected prime \(q_0\), at least
   \((1-o(1))|C|\) offsets are units. The non-diagonal and
   non-swapped equalities among \(C\) are \(O(Q^{1/2})\):
   the four-distinct contribution has expectation
   \(O(Q^3 Q^{-8/3})\), and the contributions with an internal
   repeated root or a forced \(1\) are no larger. Markov
   suffices after the above concentrations. In particular
   \(E(C)=(2+o(1))|C|^2\).

Set \(A=\{2\ell(Mb+c): b\in B,\ c\in C\}\). These are actual
dyadic even integers, all divisible by the rough prime \(\ell\).
The \(\ell\) dilation is only a polylogarithmic factor in
every exponent.

## 2. The AP cap and the Gaussian first moment

For progression counting, first undo the factor \(2\ell\):
the preimage of a progression, where integral, is an AP with
at most the original number of indices. In the \(\{Mb+c\}\)
coordinates let the AP have step \(d>0\) and length \(J\).
The offsets modulo \(M\) have period \(P=M/(M,d)\).
If \(J\le P\), they are all distinct and event 1 applies.
If \(J>P\), the active offsets lie in a single class
modulo \((M,d)\), with \(O(P^{1/3}T^{o(1)})\) members of
\(C\) by the same event. At each such offset the coarse
coordinates form an actual progression of step \(d/(M,d)\)
and at most \(1+J/P\) choices. Apply the AP cap of \(B\);
the product is \(J^{1/3}T^{o(1)}\). There is no claim about
\(B\) on arbitrary sets of coarse coordinates.

For (1), if the modulus shares a prime with \(2\ell\) all
character terms vanish. Otherwise factor out \(\chi(2\ell)\).
Within the block at \(b\), replace
\(W(2\ell(Mb+c)/H)\) by the weight at \(2\ell Mb\).
The difference is \(O(\ell Q/T)\), uniformly in \(H\), since
\(|uW'(u)|\) is bounded and every argument before dividing by
\(H\) is of scale \(T\). The total error is small, and
event 2 bounds the main part by
\(|B|Q^{1/6}T^{o(1)}=T^{1/3-13/600+o(1)}\).

## 3. The same-s mixed moment remains large

For \(q=q_0\), \(\chi(Mb+c)=\chi(c)\), as \(q_0\mid M\).
On offsets, the literal diagonal and swapped contributions
to the mixed moment are
\[
 |C|\sum_{c\in C}|\chi(c)|^2
           +\left|\sum_{c\in C}\chi(c)\right|^2
           -\sum_{c\in C}|\chi(c)|^2.
\]
The non-diagonal signed contribution can reduce this by at
most \(O(Q^{1/2})\) by event 3, so the fine mixed moment
is \(\gg |C|^2\asymp E(C)\).

First use the block-constant Gaussian weight
\(W(2\ell Mb/T)\). There is no carry: an actual sum has a
unique form \(2\ell(M S+v)\) where \(S=b+b'\) and
\(v=c+c'\in[2,2Q]\). Therefore the mixed moment in those
weights factors into the weighted energy of \(B\) times the
mixed moment of \(C\), and the ordinary energy factors the
same way with \(E(C)\). The character contributes the unit
factor \(\chi(2\ell)\), which is immaterial. The coarse
weights are bounded below on their real dyad. Restoring the
actual Gaussian weight changes the pair convolution in
\(\ell^2\) by at most
\(O(\ell Q/T)\sqrt{E(B)E(C)}\), since the coefficient error
at each real sum is at most \(O(\ell Q/T)\) times its
genuine unweighted representation count. This proves
(2); the coarse-energy contribution alone has exponent
\((1-.13)(4/3-.41)=.8033\).

Thus genuine AP caps and very small Gaussian **global**
nonprincipal sums do not imply either an absolute target
bound or a relative fixed-power saving for the mixed second
moment. The additional hypothesis missing here is that the
roots are genuinely smooth, not any choice of residue axis
or normalization.
