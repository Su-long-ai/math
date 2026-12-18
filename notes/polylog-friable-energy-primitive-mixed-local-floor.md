# A true local floor for the full-primitive mixed moment

18 December 2026 UTC. **A lower bound relative to an assumed near-target
energy, not a new lower bound for S01's original energy.** It shows
that the bare mixed moment on good small moduli is not the quantity
on which to seek a uniform fixed-power relative saving.

Freeze \(y=(\log X)^{3/2}\) and use the ordinary smooth stock through
height \(H\), or the squarefree smooth stock throughout. Let
\(T\in[X^{c},X]\) be a fixed-cutoff extremal height, with
\(E(T)\ge T^\beta\) and
\(E(H)\le E(T)(H/T)^\beta\) for \(1\le H\le T\).
Take \(\beta<3/4\) sufficiently close to \(3/4\), and put
\(L=\log T\). On the full frozen-cutoff stock give each root
Gaussian weight \(w(n)=\exp(-\log^2(n/T))\), and let \(E_G\) be
the resulting positive four-root energy. Write
\[
 F_\chi(\theta)=\sum_{P^+(n)\le y}w(n)\chi(n)e(n\theta),\qquad
 F_0(\theta)=\sum_{P^+(n)\le y}w(n)e(n\theta),\qquad
 I(q,\chi)=\int_0^1|F_\chi(\theta)F_0(\theta)|^2\,d\theta .
\]
If the stock is squarefree, impose that restriction on both sums.
Here \(F_0\) is untwisted, not the principal character at \(q\).

Fix the integer \(r\ge1\). Use the actual bank of good primes
\((\log T)^{13/10}<p\le y\) in the
[Gaussian first-moment estimate](polylog-friable-energy-gaussian-good-small-moduli.md).
For a uniformly drawn \(r\)-element subset of distinct primes of
this bank, put \(q=\prod_{i=1}^r p_i\). Then
\[
       \mathbb E_q\frac{1}{\varphi(q)}
           \sum_{\chi\ {\rm primitive}\bmod q} I(q,\chi)
                    \gg_r E_G L^{-r}.                         \tag{1}
\]
Thus a power-saving first moment for every character in this family
is compatible with, and under the height hypothesis coexists with,
a subpower lower bound on the true full-circle mixed second moment.
The conclusion is an average and existence statement, not a lower
bound for every prime tuple or every character.

## 1. Private good primes on the actual weighted words

We only use the height envelope through \(T\). First,
\(E_G\gg E(T)\): in the unweighted energy at \(T\), words containing
a root below \(bT\) cost at most \(4b^{\beta/4}E(T)\), by four-factor
Hölder. Choose a small fixed \(b>0\). All roots on the remaining
words have Gaussian weight bounded below.

For a high dyad \((U/2,U]\) with \(U\ge2T\), each root has a genuine
smooth divisor \(d\in[U/T,yU/T]\) by greedy extraction, leaving
\(n/d\le T\). Split the dyad by that actual choice. Dilation and
the fourth-norm triangle bound the norm of the unweighted dyad by
\(O(yU/T)E(T)^{1/4}\). The Gaussian decays like
\(\exp(-c j^2)\) for \(U=2^j T\). Thus the true weighted words
using any root above \(V=T\exp(C\sqrt L)\) have
\(O(E_G T^{-A})\) mass, for any prescribed fixed \(A\) on choosing
\(C\) large enough. This argument does not require an energy
envelope beyond \(T\).

Run the remaining trims on the weighted words through \(V\),
rather than transferring an unweighted proportion. Any chosen
smooth divisor \(D\ge T^\rho\) of fixed positive power leaves the
cofactor at height \(V/D<T\), where
\(E(V/D)\le E(T)D^{-\beta}T^{o(1)}\ll E_G D^{-\beta}T^{o(1)}\).
Weights are nonnegative and at most one; genuine gap divisors
at height \(V\) still cost \(T^{o(1)}\). So the proof of the
[one-slot bank exclusion](polylog-friable-energy-low-prime-bank-exclusion.md)
works on these actual weighted words, with the same power margins.
It pays a polynomially large part supported below \(L^{13/10}\)
or on the preassigned exceptional bank. Hölder likewise pays roots
below \(T^\gamma\) for any fixed \(\gamma<1\), a pair gcd exceeding
\(T^\tau\), or a maximal square-root divisor exceeding \(T^\tau\):
use the true cofactor heights \(V/d\) and \(V/d^2\) for the last
two trims and the ordinary smooth Euler tail at \(\beta/2>1/3\).

Take \(\gamma>0\) fixed and the bank-part and shared-support
exponents sufficiently small. A remaining root retains
a fixed-power product of distinct good high primes private to its
slot. Indeed a maximal square-root divisor of size at most
\(T^\tau\) bounds the entire repeated-prime part by \(T^{3\tau}\);
on the support shared with a given other root the whole part is
at most the radical of the actual pair gcd times that square-root
divisor squared. Thus each root of the retained, genuinely weighted
words has \(\gg L/\log L\) private primes in the good bank. For
upper estimates any root at most \(V\) has \(O(L/\log L)\)
high prime divisors. The bank itself has size
\(\asymp L^{3/2}/\log L\).

## 2. Full primitive projection and the lower bound

At each literal \(s\), put
\[
 m_{s,q}(u)=\sum_{\substack{a+b=s\\a\equiv u\bmod q}}w(a)w(b)
 \quad(u\in(\mathbb Z/q)^\times),\qquad
 R_{s,q}=\sum_u m_{s,q}(u).
\]
The sum uses the actual roots. The character transform of
\(m_{s,q}\) is \(B_{s,\chi}=\sum_{a+b=s}w(a)w(b)\chi(a)\);
integer orthogonality gives \(I(q,\chi)=\sum_s|B_{s,\chi}|^2\).

In CRT unit coordinates let \(\Pi_q\) be the tensor product of
the operators subtracting the uniform mean in each prime coordinate.
For \((s,q)=1\), its evaluation at the real sum residue is
\[
 J_{s,q}=(\Pi_q m_{s,q})(s\bmod q)
     = \sum_{\substack{a+b=s\\(a,q)=1}}w(a)w(b)
             \prod_{i=1}^r\left({\bf1}_{p_i\mid b}
                                      -\frac{1}{p_i-1}\right).
                                                               \tag{2}
\]
This uses \(a\equiv s\bmod p_i\) exactly when \(p_i\mid b\).
The transform of \(\Pi_q m\) keeps precisely the **full primitive**
characters, not induced characters. Thus
\[
 |J_{s,q}|^2\le\|\Pi_q m_{s,q}\|_2^2
           =\frac1{\varphi(q)}
                \sum_{\chi\ {\rm primitive}\bmod q}|B_{s,\chi}|^2 .
\]

Average \(\sum_{(s,q)=1} R_{s,q}J_{s,q}\) over the bank. In the
leading term of (2), any retained actual word \(a+b=c+d=s\)
is counted whenever all \(r\) selected primes are private to the
root \(b\). Then both \(a,c\) and the true \(s\) are units.
For that very word the probability is \(\gg_r L^{-r/2}\),
by sampling its actual private prime set without replacement.
All other leading contributions are positive. This gives
\(\gg_r E_G L^{-r/2}\).

For a proper subset of \(j<r\) prescribed prime divisibilities
in the expansion, drop the unit restrictions only for its
absolute upper. On actual words through \(V\), the \(j\) drawn
primes divide the true \(b\) with probability
\(O_r(L^{-j/2})\); the remaining reciprocal factors are
\(O_r(L^{-(13/10)(r-j)})\). Hence its contribution is strictly
smaller than \(E_G L^{-r/2}\). The removed height tail contributes
a relative power error even for the entire finite expansion.
Since \(\sum_s R_{s,q}^2\le E_G\) by positivity, Cauchy on the
true \(s\) and the modulus bank proves (1).

## 3. The local part can be subtracted exactly

For each prime coordinate with \(s\not\equiv0\bmod p_i\), split the
unit residues into the special point \(u_i=s\bmod p_i\) and its
complement. If \(s\equiv0\bmod p_i\), take one unit stratum.
Let \(L_{s,q}\) be the orthogonal projector to functions constant
on the resulting product strata, with the ordinary counting inner
product. It keeps each stratum's actual mass: no randomized count of
two smooth roots is substituted. It commutes with \(\Pi_q\)
because each coordinate stratum space contains the constants.

For \((s,q)=1\), the full primitive part of this local model is
rank one on the tensor of centered special points. Its squared norm
is exactly
\[
             \|\Pi_q L_{s,q}m_{s,q}\|_2^2
             =\frac{|J_{s,q}|^2}
                    {\prod_i (1-1/(p_i-1))}.
\]
If \(s\) is a nonunit this local primitive part is zero. In every case
one has the exact orthogonal decomposition
\[
 \frac1{\varphi(q)}\sum_{\chi\ {\rm primitive}\bmod q}|B_{s,\chi}|^2
      =\|\Pi_q L_{s,q}m_{s,q}\|_2^2
              +\|\Pi_q(I-L_{s,q})m_{s,q}\|_2^2.               
\]
The private-prime argument forces the first term on average.
The second is the genuine centered same-s remainder. A bound
for it cannot be inferred from one-root equidistribution, and
(1) does not settle it or close S01.
