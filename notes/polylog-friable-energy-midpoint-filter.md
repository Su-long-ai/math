# A near-midpoint private row and one universal integer test

16 December 2026 UTC. **Reduction and angular estimate only.**
An excess for the original energy would give a large private row
already centred at the fixed real ratio \(1\), rather than an
unknown real centre. Use that symmetry to replace the growing
family of Laurent tests by **one** universal integer test. Its
coefficients have no exponential-in-\(k\) factor. This leaves open
the lower bound for the constant coordinate *relative to the size
of the lift*.

## 1. Localize all cells before private pruning

Assume along a sequence that the frozen dyadic even energy is at
least \(X^{3/4-o(1)}\). This is the sequence that would exist if no
fixed power saving were true. Fix
\[
 0<\epsilon<1/24,\qquad
 0<\nu<1/12-2\epsilon,\qquad
 \beta=3/4-2\epsilon-\nu,\quad M=\lceil X^\epsilon\rceil .
\]
With \(y=(\log X)^{3/2}\) and these same \(M,y\) at **every**
height \(1\le t\le X\), partition \((t/2,t]\) into \(M\)
equal half-open cells. Put \(A_i(t)\) equal to all positive
\(y\)-smooth integers in the \(i\)-th cell. Write
\[
       \mathcal E(t)=\sum_i E^+(A_i(t)).
\]
At \(t=X\), a sum lies in the sumsets of only \(O(M)\) ordered
cell pairs: after choosing the first cell, at most three second
cells are possible. Cauchy–Schwarz at each sum, followed by
Cauchy–Schwarz for the two difference counts of each mixed
energy, gives
\[
 E^+(F_X)\ll M\sum_{i,j}
     E^+(A_i(X))^{1/2} E^+(A_j(X))^{1/2}
 \le M^2\,O(\mathcal E(X)).
\]
This saves a factor of \(M\) against simply taking the best cell.
Choose real \(T\in[1,X]\) within a factor of two of the supremum
of \(\mathcal E(t)/t^\beta\). Thus
\[
 \mathcal E(T)\gg X^{\nu-o(1)}T^\beta,\qquad
 \mathcal E(t)\le2(t/T)^\beta\mathcal E(T).
\]
The elementary [Rankin and progression estimates](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved)
give \(\mathcal E(T)\le\Psi(T,y)^3\le T X^{o(1)}\),
so \(T\ge X^{\nu/(1-\beta)-o(1)}\). In fact \(T\gg M\):
if \(T\le 2M\), each cell contains at most one integer and
\(\mathcal E(T)\le\Psi(T,y)\), impossible here.

The important point is that division of the smooth \(d\)-multiple
slice in cell \(i\) gives exactly \(A_i(T/d)\) for smooth \(d\le T\).
The fourth norm is taken jointly on cell index (counting measure)
and the unit circle. Hence the norm of this slice is at most
\[
           2^{1/4}d^{-\beta/4}\mathcal E(T)^{1/4}.           \tag{1}
\]
In particular the [private cutoff](polylog-friable-energy-whole-word-ratio-moments.md#1-exact-private-cutoff)
works **before** selecting a cell. To spell this out, choose
\(1/3<\sigma<\beta/2,\ (3/2)(1-\sigma)<\tau<1\) and
\(G=\exp((\log X)^\tau)\). The sum of \(d^{-\beta/2}\)
over smooth \(d\ge G\) is \(o(1)\) by Rankin, bounding the
Euler product by \(\exp(O_\sigma(y^{1-\sigma}))\).
Hölder with (1) in two slots deletes every pair gcd at least
\(G\) at cost \(o(\mathcal E(T))\). In one slot use (1)
with \(d^2\) to delete every square divisor \(d^2,\ d\ge G\)
at the same cost. These are counts of actual nonnegative
quadruples summed over the common cell index.

As in the private cutoff, freeze every repeated prime power and
every shared prime in four coefficients \(\le G^6\); the former
part divides the cube of the largest square-root divisor and the
remaining shared part divides a product of three pair gcds.
A single coefficient tuple and a single four-colouring of the
remaining primes retain \(\mathcal E(T)X^{-o(1)}\) genuine
words. The residual factors are squarefree, on four disjoint
palettes, and coprime to every fixed coefficient. Indeed a random
colouring captures each word with probability \(X^{-o(1)}\)
by the usual distinct-prime-factor bound.

The number of possible first ordered pairs in these words is
at most
\[
 \sum_i |A_i(T)|^2
 \le \Psi(T,y)\max_i |A_i(T)|
 \ll X^{o(1)} T^{2/3} M^{-1/3}
\]
by the progression bound. Freeze one first pair with at least the
average number of opposite books. On the opposite pair the gcd is
now fixed (the gcd of its two coefficients); divide it out.
This gives distinct primitive books
\[
  x_i+y_i=h,\quad (x_i,y_i)=1,\quad x_i=c_x a_i,\quad y_i=c_y b_i,
 \qquad |\log(x_i/y_i)|\le 1/M,                              \tag{2}
\]
with \(h=T X^{o(1)}\), fixed \(c_x,c_y=h^{o(1)}\), private
squarefree \(a_i,b_i\) as above, and cutoff \(O((\log h)^{3/2})\).
The log estimate follows from the original cell length \(T/(2M)\)
and lower endpoint at least \(T/2\), unchanged by common division.
The number \(N\) of books satisfies
\[
 N\gg X^{\nu-o(1)} T^{\beta-2/3} M^{1/3}
    \ge h^{\,1/12-5\epsilon/3-o(1)}.                         \tag{3}
\]
Here \(X\ge T\), so the \(X^\nu\) factor compensates the
\(-\nu\) in \(\beta\). In particular (2) gives real width
\(\le h^{-\delta}\) for any fixed \(0<\delta<\epsilon\)
and sufficiently large \(X\).

## 2. One small even polynomial for both halves

Let \(1\le e\le k\), \(w_q=\binom{2k}{k+q}\) and
\(w_0=\binom{2k}k\). There is a nonzero even integer polynomial
\(P\) of degree at most \(D=2e-2\) such that
\[
 \begin{aligned}
   &\sum_{q=1}^k w_q(2q)^j P(2q)=0\quad(1\le j<e),\\
   &\Lambda=\sum_{q=-k}^k w_q P(2q)\ \in\ 4^k\mathbb Z_{>0},\\
   &\max_{|q|\le k}|P(2q)|\le C_{k,e}:=(2k+1)^{6e^2}.         \tag{4}
 \end{aligned}
\]
In particular the polynomial depends on neither the input books
nor any prospective solution of the congruences.

For positive \(m\), let \(S_m=\sum_{q=1}^k w_q(2q)^m\).
For even \(m\) this is a multiple of \(4^k/2\), by expansion
of the \(m\)-th moment of a sum of \(2k\) independent fair
signs: each ordered monomial has expectation 0 or 1.
For odd \(m\), \(S_m\) is a multiple of \(w_0\). In fact
\[
 B_m(t)=(k+t/2)(t-1)^{m-1}-(k-t/2)(t+1)^{m-1}
\]
is a monic odd integer polynomial of degree \(m\). Telescoping
with \((k+q)w_q=(k-q+1)w_{q-1}\) gives
\(\sum_{q=1}^k w_q B_m(2q)=k w_0\).
Induction gives the claim, including \(m=1\).

Take the matrix with rows \(j=0,\ldots,e-1\) and columns
\(\ell=0,\ldots,e-1\) obtained by pairing \(t^j\) and
\(t^{2\ell}\) at \(t=2q,\ 0\le q\le k\), with weights
\(w_0,2w_1,\ldots,2w_k\). Divide each even row by \(4^k\)
and each odd row by \(2w_0\). The matrix is integral by the
preceding identities (the \((0,0)\) entry is 1). Its determinant
is positive by Cauchy–Binet: each ordered node subset contributes
the product of the two positive Vandermondes for \(t\) and \(t^2\)
and the positive weights, before positive row normalization.

Use the signed cofactors of row 0 as the coefficients of
\(P(t)=\sum_{\ell<e}c_\ell t^{2\ell}\). This proves the first
two assertions of (4), with \(\Lambda/4^k\) equal to the
determinant. Each matrix entry has absolute value at most
\((2k+1)^{3e}\), since \(4^k\le(2k+1)w_0\).
The cofactor expansion and evaluation on \(|t|\le2k\)
give the stated \(C_{k,e}\).

## 3. A single scalar test and a relative bound

Write \(X_i=x_i^k,\ Y_i=y_i^k,\ z_i=-x_i/y_i\).
For integers \(u_i,v_i\), let \(a_i'=X_i u_i,\ b_i'=Y_i v_i\),
assume \(\sum a_i'=\sum b_i'=b_0\), and put
\(H=\sum_i(|a_i'|+|b_i'|)\).
Define the two Laurent halves
\[
 F_-(Z)=\sum_{-k\le q<0}(-1)^q w_q P(2q)Z^q,\qquad
 F_+(Z)=\sum_{0\le q\le k}(-1)^q w_q P(2q)Z^q .
\]
The sum \(F=F_-+F_+\) comes from applying
\(P(2Z\,d/dZ)\) to \((-1)^k Z^{-k}(1-Z)^{2k}\).
Thus \(F(z_i)\equiv0\bmod h^{2k-D}\) since
\(1-z_i=h/y_i\) and \(x_i,y_i\) are units at every prime
dividing \(h\).

Impose just one matching row
\[
       \sum_i(a_i'-b_i') F_-(z_i)=0\bmod h^{2k-D}.            \tag{5}
\]
It follows that the integer
\[
                J=\sum_i(a_i' F_-(z_i)+b_i' F_+(z_i))        \tag{6}
\]
is divisible by \(h^{2k-D}\); the two separate denominators
in (6) are cleared by the corresponding \(X_i,Y_i\).
If \(|u_i|\le B Y_i,\ |v_i|\le B X_i\), then
\[
    |J|\le N B C_{k,e} h^{2k},
\]
since \((x_i y_i)^k\sum_q w_q(x_i/y_i)^q=h^{2k}\).
Consequently \(N B C_{k,e} h^D<1\) forces \(J=0\).
Alternatively one may impose the single **unmatched** linear
congruence \(J=0\bmod h^{2k}\) directly, in which case
\(N B C_{k,e}<1\) is enough. The distinction matters for a
lift theorem restricted to matching rows.

Suppose now \(J=0\) and \(|\log(x_i/y_i)|\le w\).
Expand \(\exp(q\log(x_i/y_i))\) through degree \(e-1\)
at each node. All positive-degree Taylor terms vanish separately
on the two half-windows by (4) and evenness. The constant terms
sum to \(\Lambda b_0\) by the matching scalar coordinate.
The Taylor remainder has absolute value at most
\(\exp(kw)(kw)^e/e!\). Hence
\[
                 |b_0|\le H C_{k,e}\exp(kw)(kw)^e/e!.       \tag{7}
\]
There is no loss \(\exp(O(k))\) here.

For example take \(L=\log h,\ k=\lfloor L\rfloor\),
\(g=\gamma k/\sqrt L\) for any fixed \(\gamma>0\),
\(e=\lfloor g/4\rfloor,\ B=h^{-g}\).
Then (2)–(5) imply (7) with \(|b_0|\le H h^{-\delta e/2}\)
for large \(h\), since \(N\le h\), \(D\le g/2\)
and \(\log C_{k,e}=O(g^2\log k)=o(gL)\).
One may also use the [common feature theorem](polylog-friable-energy-common-feature-lift.md)
with the digits of (5) and constant 1; reducing \(\gamma\)
by a fixed factor absorbs the \(x_i^{-k},y_i^{-k}\)
normalization in \(B\). The rank of this compressed digit family
need not equal that of the entire reciprocal bank.

## 4. Why this is not a contradiction

The [designated-coordinate theorem](polylog-friable-energy-designated-coordinate.md)
accepts the single row (5), but fixes the original bank first,
and gives an absolute rather than a uniform relative lower bound.
There is also an intrinsic approximation in the new test:
\[
  R_i=\frac{(x_i y_i)^k}{h^{2k}} F(z_i)
      =\sum_{m=0}^{2k}\binom{2k}m
          (x_i/h)^m(1-x_i/h)^{2k-m}P(2m-2k)
\]
is the value of a rational polynomial in \(x_i/h\) of degree
at most \(D\), by expanding \(P(2m-2k)\) in falling factorials.
Its coefficients in that variable are integers. In particular
\(h^D R_i\) is integral. By (4) and the same Taylor argument,
\(R_i\) already approximates
\(\Lambda(x_i y_i)^k/h^{2k}\) to error at most
\(C_{k,e}\exp(kw)(kw)^e/e!\), since \(4x_i y_i\le h^2\).
A dimension bound on the rational span of the test rows alone
does not rule out this approximation. A separate arithmetic
argument forcing a lift that violates (7) is still missing.

[Exact finite replay](../experiments/polylog_friable_midpoint_filter.py)
checks the cell reduction, moment divisibilities, cofactor
construction, Laurent congruences, and projected polynomial.
