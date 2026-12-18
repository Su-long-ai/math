# A strictly centered same-s receiver from a fixed prime palette

18 December 2026 UTC. **A conditional reduction from a putative
failure of S01. It supplies a true centered lower bound, not the
independent upper bound needed to close S01.**

Freeze \(y=(\log X)^{3/2}\). Suppose \(T\in[X^c,X]\) is an
extremal height for the smooth energy at this cutoff, so that
\[
 E=E(T)\ge T^\beta,\qquad
 E(H)\le E(H/T)^\beta\quad(1\le H\le T),
\]
with \(\beta<3/4\) sufficiently close to \(3/4\). Use the
squarefree stock throughout if desired. Write \(L=\log T\),
\(\rho=1/20\), \(r=\lfloor\rho L/\log L\rfloor\), and
\(\lambda=L^{1/2}\).

There is a fixed palette \(\mathcal P\) of primes in
\((L^{13/10},y]\) and a true smooth stock \(B\) at height \(T\)
which is unit at **every** prime of \(\mathcal P\), with the
following consequence. At each integer sum \(s\), on the actual
pairs from \(B\), simultaneously center the first-root residues
inside the allowed unit classes for each prime of a label \(D\)
supported on \(\mathcal P\). Define its exact squared projection
\(Z_D\) as below, and let \(Z_D^\circ\) denote its expansion with
the literal zero-gap and the swapped representational diagonal
words removed. Then
\[
  \sum_{\substack{D\ {\rm squarefree}\\p\mid D\Rightarrow p\in\mathcal P\\
                  \omega(D)\le\lfloor3L/\log L\rfloor}}
             \lambda^{\omega(D)} Z_D^\circ
       \ \ge\ E T^{(3\beta/2-1)\rho-o(1)}.                    \tag{1}
\]
In particular an independent upper bound
\(T^{0.75625-\epsilon}\) for this **signed total**, uniformly on
the relevant fixed palettes and stocks, would suffice at
\(\beta\) close enough to \(3/4\) (adjust the slack if
\(\epsilon\) changes). The critical exponent is
\(3/4+\rho/8\). No such upper is proved here.

## 1. Recover one fixed palette before forming the receiver

The [low-prime bank exclusion](polylog-friable-energy-low-prime-bank-exclusion.md)
and the actual gcd, square-divisor and low-height trims leave a
\(1-o(1)\) proportion of the real words in which the first
root has at least \(r\) distinct private primes above \(L^{13/10}\).
Here private means absent from the other three roots. For example,
retain roots above \(T^{9/10}\), make each low-bank part at most
\(T^\eta\), and trim the maximal square-root divisor and every
actual pair gcd at \(T^\tau\), for sufficiently small fixed
\(\eta,\tau>0\). Removing the entire shared support and repeated
powers then still leaves more than \(r\) eligible primes
(use \(\log y=(3/2+o(1))\log L\)).

For each retained word choose one actual private divisor \(D\)
of the first root with precisely \(r\) listed primes. This
choice is before coloring. Randomly and independently color
every high prime either as a label prime or an ordinary prime.
Keep the word if all primes of its chosen \(D\) are label primes
and every high prime of the other three actual roots is ordinary.
There is no conflicting constraint by privacy. There are only
\(O(L/\log L)\) letter constraints in a word, so one fixed
coloring keeps \(E T^{-o(1)}\) assigned words. Take its entire
label palette as \(\mathcal P\), and let \(B\) be the genuine
height-\(T\) stock avoiding all primes in \(\mathcal P\). In
particular the same \(B\) works for every selected \(D\);
one does not vary the unit stock with the modulus.

Take a dyadic label and mass bin: \(D=T^{v+o(1)}\) and
the actual number \(M_D\) of assigned words is \(E T^{-t+o(1)}\).
One bin has total \(E T^{-o(1)}\) and \(T^{t+o(1)}\) labels
(discard labels with polynomially negligible mass before
binning). The elementary reciprocal factorial bound gives
\[
 \sum_{\omega(D)=r,\ p\mid D\Rightarrow p\in\mathcal P}1/D
          \le \frac{(\sum_{p\in\mathcal P}1/p)^r}{r!}
          =T^{-\rho+o(1)},
 \qquad t\le v-\rho+o(1),\qquad v\le(3/2)\rho+o(1).
\]
In the original strict equality chart \(a+b=c+d\), put
the marked first root \(a\) on the difference shore \(a-c=d-b\).
For \(A_D=\{a\in A(T):D\mid a\}\), two Cauchy steps on **real**
sum/difference counts give
\[
 \frac{M_D^2}{E}
     \le \sum_h r_{A_D-A_D}(h)r_{B-B}(h)
     \le |A_D||B| + \sqrt{E(T/D)}\sqrt{X_D},\qquad
 X_D=\sum_{\substack{h\ne0\\D\mid h}}r_{B-B}(h)^2.
\]
The \(h=0\) part is at most \(T^{2/3-v/3+o(1)}\);
\(2t-v/3\le\rho/2+o(1)<\beta-2/3\) makes it negligible.
Therefore \(X_D\ge E T^{\beta v-4t-o(1)}\) and
\[
                  \sum_{\rm bin}X_D
                   \ge E T^{-(3/2)(1-\beta)\rho-o(1)} .
\]
Each actual nonzero gap has only divisor-many labels, so the
same lower bound holds for the total actual \(B\)-energy words
with \(h\ne0\) and at least \(r\) palette primes dividing \(h\).
Of those, at most \(|B|^2\) are swapped representational
diagonals, negligible at this exponent. In the receiver below,
\(h=a-c\) is the real gap of those actual \(B\)-words.

## 2. Exact centered projection and real positivity after summing labels

For a fixed true sum \(s\) and \(p\in\mathcal P\) the allowed
residues of a first root are
\[
 \Lambda_p(s)=\mathbb F_p^\times\setminus\{s\bmod p\}
       \quad(p\nmid s),\qquad
 \Lambda_p(s)=\mathbb F_p^\times\quad(p\mid s).
\]
Both original roots are units. Put \(\ell_p(s)=|\Lambda_p(s)|\)
and \(K_{p,s}(h)={\bf1}_{p\mid h}-1/\ell_p(s)\). For a squarefree
\(D\) on this palette, define
\[
 Z_D=\sum_{\substack{a+b=c+d=s\\a,b,c,d\in B}}
                    \prod_{p\mid D}K_{p,s}(a-c).
\]
The sum includes all actual values of \(s\). On each one it is
the squared norm of the tensor of the projections
\(I-\mathbf1\mathbf1^{*}/\ell_p(s)\), applied to the actual
residue inventory in the product of the allowed sets by CRT.
Thus \(Z_D\ge0\), including \(D=1\) by the empty-product
convention. In each coordinate this is the complement of
both the constant and the special residue bin in the
[local model](polylog-friable-energy-primitive-mixed-local-floor.md);
it does not retain the forced local primitive term from that
model. There is no claim of per-label PSD after the strict
diagonal deletion defining \(Z_D^\circ\).

On summing **all** subsets of the finite palette, the resulting
strict-word sum is exactly
\[
  \sum_D\lambda^{\omega(D)} Z_D^\circ
    =\sum_{\substack{a+b=c+d=s\\ a,b,c,d\in B\\a\ne c,\ a\ne d}}
                      \prod_{p\in\mathcal P}
                                 (1+\lambda K_{p,s}(a-c)).
\]
Every factor is positive. The factors with \(p\mid h\) are
at least \(1+\lambda(1-O(L^{-13/10}))\); the product of the
others is at least \(\exp(-O(\lambda\sum_{p\le y}1/(p-2)))=
T^{-o(1)}\) (the palette only contains large primes). Hence the
words from Section 1 supply at least
\(E T^{\rho/2-(3/2)(1-\beta)\rho-o(1)}\), the exponent in (1).

## 3. Truncation and the remaining upper

For a nonzero real \(h\) let \(m\) be its number of palette
prime divisors. Since \(|h|\le T\) and \(p>L^{13/10}\),
\[
     m\le(10/13+o(1))L/\log L.
\]
For degrees exceeding \(K=\lfloor3L/\log L\rfloor\), the
absolute contribution per strict word, regardless of \(s\), is
at most
\[
   (1+\lambda)^m \sum_{j>K-m}\frac{A^j}{j!},
       \qquad A=\lambda\sum_{p\in\mathcal P}\frac1{p-2}
                    \ll L^{1/2}\log L .
\]
This follows by unconditionally summing the choices of
primes dividing \(h\); at least \(K-m\) factors must come from
primes not dividing \(h\). The factorial bound gives
\(T^{10/13-3/2+o(1)}\), in particular \(O(T^{-1/2})\)
uniformly in the nonzero gap. The entire tail is
\(O(E T^{-1/2})\) and cannot mask the lower bound. Every
retained modulus has polynomial height. The zero-gap
deletion is essential for this tail estimate.

Thus the desired upper concerns the actual centered total
on strict words, not the bare small-prime mixed moment, nor
the principal/local term forced even on genuine smooth
stocks. Establishing that upper is open.
