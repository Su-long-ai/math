# A literal weighted top-prime autocorrelation obstruction with AP caps

2026-12-16 UTC. This is a **nonsmooth-root** construction. It
matches the actual integer positivity, dyadic height, sizes, uniform
AP caps, and even genuine polynomial private top-prime radicals
on the bad words of the
[top-prime contraction](polylog-friable-energy-top-prime-log-contraction.md).
It does not match full smoothness of the root cofactors, smooth
multiplicative closure, or the cross-height fixed-cutoff extremizing
law. It is not a counterexample to the original problem or to the
contraction restricted to the true extremizing smooth stock.

There are integer stocks \(A\) in dyadic intervals of height \(T^{1+o(1)}\)
(shift \(T\) by the harmless factor 2 to make the roots even) with
\[
 |A|\asymp T^{1/3},\quad E(A)=T^{3/4+o(1)},\quad
 |A\cap P|\le T^{o(1)} |P|^{1/3}
\]
for every actual AP \(P\) of finite length in the dyad, but for a true
prime bank of size \(M\asymp y/\log y\), \(y=(\log T)^{3/2}\),
\[
  \frac{1}{E(A)}\sum_{h\ne0}
   \left[M^{-1}\sum_p r_p^\circ(p h)\right]^2
      \asymp \frac{k}{M}=(\log T)^{-1/2+o(1)}.                 \tag{1}
\]
Here the witnesses in \(r_p^\circ(ph)\) are actual ordered pairs
of \(A\), both \(p\)-units, with \(p\nmid h\); the lower bound
even uses distinct bank primes \(p,q\) on the two sides.
The gap statistic is a true positive autocorrelation, not freely
prescribed coefficients. It falls short of the desired
\((\log T)^{-7/8-\epsilon}\) bound. The raw upper in (1) is
immediate from the Schur bound with row degree \(M\) and column
degree \(O(k)\), since every \(d\ll T\) has at most
\(O(\log T/\log y)=O(k)\) bank prime factors.

## 1. An actual sparse digital stock

Take primes in \([Y,y]\), \(Y=y/2\). Set \(\gamma=.02\),
\(\rho_*=.01\), \(\rho=.06\), \(B_0=128=2^7\).
Reserve \(d_0=\lfloor\rho_*\log T/\log Y\rfloor\) primes
\(\ell_i\), with product \(U_*=T^{\rho_*+o(1)}\); the active
bank has \(M_0=M-d_0\) primes. Let
\(k=\lfloor\gamma\log T/\log Y\rfloor\) and, for all active
\(k\)-sets \(S\), form \(d_S=\prod_{p\in S}p\).
There are \(K=\binom{M_0}{k}=T^{\gamma/3+o(1)}\) choices,
each \(d_S=T^{\gamma+o(1)}\).
Let
\[
 \kappa=\log_{B_0}((2B_0^3+B_0)/3),\quad
 b=(3/4-\gamma/3)/\kappa,\quad
 j=\lfloor b\log T/(2\log B_0)\rfloor,\quad J=B_0^j .
\]
For large \(T\), \(j>d_0\). At each of the \(j\) digit positions
choose an independent uniformly random odd \(u_i\in[T^\rho,2T^\rho]\)
in one fixed class modulo \(U_*\): a reserved position is 1 at
its own \(\ell_i\) and 0 at all other reserve primes; an
unreserved position is 0 at all of them. Define
\[
    Z=\left\{\sum_{i=0}^{j-1}u_i x_i B_0^{3i}:
                    0\le x_i<B_0\right\}.
\]
Actual digit differences inject: the lowest differing coordinate of
two such difference vectors has nonzero coefficient of magnitude
\(<2B_0\), so the 2-adic valuation there is lower than at any
later differing digit, regardless of the odd \(u_i\)'s.
Thus \(|Z|=J\), \(E_Z=((2B_0^3+B_0)/3)^j=J^\kappa\) exactly.
Write \(H_Z\) for a uniform upper bound \(\ll T^\rho J^3\)
on the height and choose \(D=U_*2^m\) between
\(10 y^k H_Z\) and \(20 y^k H_Z\). Set \(B=Z+D Z\).
Then \(|B|=J^2,\ E_B=E_Z^2\), and
\(d_S v=d_R v'\) for \(v,v'\in B-B\) separates the two
integer axes: the low-axis mismatch has absolute value \(<D\).
All these assertions also hold at every actual choice of \(u_i\).

For an arbitrary step \(s\ne0\), an AP of \(H\) terms injects
into its classes modulo \(2^{v_2(s)+\lceil\log_2H\rceil}\).
The common lower \(v_2(s)\) bits lock every digit whose starting bit
is at least \(\log_2 B_0\) below them, by lowest-coordinate uniqueness.
Digits starting at or above the upper cutoff are invisible;
the remaining positions number at most
\(\log_2 H/(3\log_2 B_0)+O(1)\).
This holds through both stacks, since the second is shifted by
\(v_2(D)\), with a separating gap at least \(3\log_2 B_0\)
for large \(T\). The odd multiplier does not change the argument.
Hence any actual progression in \(B\) has at most \(C H^{1/3}\)
members, where the constant may depend on \(B_0\). In an
affine dilate \(d_S B+x\), intersect the test AP first with
the corresponding residue class of \(d_S\); after dividing
by \(d_S\) its indices are still one AP of at most \(H\) terms.

## 2. Place the digital blocks and pay the exact energy

Independently choose \(t_S\equiv-d_S^{-1}\pmod{U_*}\) uniformly
among the shifts putting
\(A_S=1+d_S(t_S+B)\) in \((T/2,T]\). The span parameter has
exponent \(2\gamma+\rho_*+3b+2\rho+o(1)<1\), so each such
choice has atom \(\Delta\ll T^{\gamma+\rho_*-1+o(1)}\).
For an actual AP of \(H\) terms the expected planted load
is \(O(H K J^2\Delta)\ll H^{1/3}T^{-c}\) for some \(c>0\),
since \(\gamma/3+b+\gamma+\rho_*<1/3\) and \(H\ll T\)
after clipping to the dyad. The random block contributions are
independent, each at most \(C H^{1/3}\).
A bounded-variable Chernoff bound, after this normalization,
gives failure \(O(T^{-10})\) at a sufficiently large fixed
multiple of the cap. Union over the \(O(T^3)\) APs inside the
dyad, with \(H=1\) trivial. Duplicate roots have expectation
\(O((KJ^2)^2\Delta)=o(1)\). True equalities whose four block
labels are not formally balanced have expectation at most
\(O((KJ^2)^4\Delta)=o(KE_B)\): expose a shift with nonzero
coefficient after fixing the digit points and the other shifts.

For a formally balanced pair of block labels \(S,R\), let
\(a=d_S/(d_S,d_R)\), \(b'=d_R/(d_S,d_R)\). Separation of the
two axes bounds its energy by \(O(I_{a,b'}^2)\), with
\(I_{a,b'}=\sum_v r_Z(a v)r_Z(b' v)\). By Cauchy this is at
most \(U_a U_{b'}\), where \(U_a=\sum_{a\mid d}r_Z(d)^2\).
For two nonzero fixed digit-difference vectors, their divisibility
by \(a,b'\) respectively has probability \(O(1/(ab'))\).
If the vectors share an active position, expose its \(u_i\)
last: its two nonzero digit coefficients have magnitude \(<B_0<Y\),
both units at the active primes, and \(a,b'\) are coprime.
Otherwise use two independent positions. The fixed underlying
period \(2U_*\) is coprime to \(ab'\), and the choice count
\(T^{\rho-\rho_*+o(1)}\gg ab'\), so the ordinary CRT bound
applies uniformly. The one-zero and two-zero cases give
\[
 \mathbb E(U_a U_{b'})\ll J^4+J^2E_Z(1/a+1/b')+E_Z^2/(ab').
\]
For fixed \(S\) at distance \(t=|S\setminus R|\), there are
\(\binom kt\binom{M_0-k}t\) choices and \(a,b'\ge Y^t\).
The sum with \(Y^{-t}\) is at most
\(\exp(2\sqrt{kM_0/Y})=T^{o(1)}\); the analogous sum with
\(Y^{-2t}\) is \(O(1)\). Thus the total expected balanced
energy is
\[
 O(K^2J^4+KJ^2E_ZT^{o(1)}+KE_B)=O(KE_B),
 \qquad KE_B=T^{3/4+o(1)}.
\]
Fix the digital coefficients with this uniform upper, and then
choose shifts meeting it, the off-balance and duplicate bounds,
and all AP caps. The last high-probability requirements are
uniform in the digital coefficients; the combined energy
bound uses only a constant Markov enlargement.

## 3. Real unit, private-root and same-gap inventory

Each \(\ell_i\) divides a placed point exactly when its own
low-stack digit is zero, by the residue of \(t_S\) and
\(D=0\bmod U_*\). In the uniform true energy of \(B\) the
digit quadruples are independent uniform equal-difference
words on \([0,B_0)\). One root digit is zero with probability
at least \(1/(2B_0)\), by counting \(B_0(B_0+1)/2\) such
words. Two specified digits vanish with probability at most
\(2/B_0^2\), because they leave at most \(B_0\) such words.
For \(1-o(1)\) of genuine \(B\)-energy words, every root has
at least \(d_0/(4B_0)\) zero positions exclusive of the other
three, and any pair has at most \(4d_0/B_0^2\) common zeros,
by Chernoff. Trim the common \(B\) stock to points with at
least \(d_0/(4B_0)\) **individual** zeros. This preserves
\(1-o(1)\) of the same energy. All planted retained roots have
a genuine top-bank radical \(T^{\rho_*/(4B_0)+o(1)}\) or larger.
The private statement is on the comparison witnesses, not on
arbitrary padded words.

For each active \((k-1)\)-set \(R\) and nonzero inner gap \(v\),
write \(h=d_R v\). For every distinct active \(p,q\notin R\)
not dividing \(v\), the two actual ordered pairs from the
same retained \(B\)-difference class are present in blocks
\(R+p,R+q\), with raw gaps \(p h,q h\), and both roots of
each pair are 1 at their own added prime. There are
\((1-o(1))M^2\) ordered choices of \((p,q)\), uniformly in
nonzero \(v\). At fixed \(p,h\), different \(R\) use distinct
actual blocks and no physical pair is counted twice.
The zero inner gap costs only \(J^4=o(E_B)\).
Thus the squared normalized \(h\)-mass is at least
\((1-o(1))\binom{M_0}{k-1}E_B\), even if we retain only the
private good inner words. Comparing with \(O(KE_B)\) gives (1).
The normalized loss is a constant, not an unspecified \(T^{o(1)}\)
loss. Multiplying the opposing pairs by \(q,p\) produces
a genuine four-root equality; it has distinct roots, since
one pair is \(p\)-unit, and the other is divisible by \(p\).

If desired, one can keep the lower on comparisons with all pair
gcds below \(T^\xi\) in raw roots, for fixed
\(\xi=\rho_*/(5B_0)\). On a retained good quadruple the common
reserved radical for each pair is \(<T^{\xi/2}\).
Within one block, the gcd is prime to \(d_S\) and divides
the fixed nonzero inner difference, so it has only divisor-many
candidate values. A divisor \(e\ge T^\xi\) shares at most
\(T^{\xi/2}\) with \(U_*\), even allowing powers in \(e\)
since \(U_*\) is squarefree. The chance of its dividing a
chosen root over the shift is at most
\(O((e,U_*)/e+\Delta)\).
Across two blocks the shifts are independent; sum the squared
bound over \(e\ge T^\xi\) with \((e,U_*)\le T^{\xi/2}\).
Grouping by a divisor of \(U_*\) bounds this by
\(T^{-\xi/2+o(1)}+O(T\Delta^2)=o(1)\).
Thus a suitable earlier shift choice loses only \(o(1)\) of
the exact comparison mass. Scaling the two pairs by \(p,q\)
only multiplies a pair gcd by at most \(y^2\), while each
private reserved radical exceeds \(T^\xi\).
The resulting small-part gap is a fixed-power assertion
for this particular \(\xi\), not a subpower-gcd guarantee.

## 4. Padding to the natural cardinality

The planted stock already has the required energy but only
\(T^{\gamma/3+b+o(1)}\) elements. Independently sample
\(\lfloor T^{1/3}\rfloor\) integers in the same dyad by choosing
a random genuine product \(g\) of
\(\lfloor .01\log T/\log Y\rfloor\) distinct top-bank primes,
then an actual multiple of \(g\) uniformly in the dyad.
Each point has a genuine polynomial top radical.
The point atom is at most \(T^{.01-1+o(1)}\).
The expected energy of the padding is
\(O(T^{2/3}+T^{4/3+.01-1+o(1)})\); nontrivial repeated-index
relations may also be bounded by exposing a nonzero coefficient.
Duplicates and overlaps with the planted stock have expectation
\(o(1)\). For step \(s\), a genuine squarefree bank divisor \(e\)
is included in \(g\) with probability \(\ll e^{-1/3+o(1)}\),
so \(\mathbb E(g,s)\le s^{2/3}T^{o(1)}\) by divisor summation.
In an \(H\)-term AP of \(H\ge2\) and length \(Hs\ll T\),
the expected padding load is at most
\(T^{1/3}(H\,s^{2/3}T^{-1+o(1)}+T^{.01-1+o(1)})
\le H^{1/3}T^{o(1)}\). Chernoff and a polynomial union
bound give the claimed uniform AP cap. Minkowski in \(L^4\)
makes the actual padding energy change \(o(E_A)\);
the comparison lower only increases.

This leaves full smoothness of the **root cofactors**, rather
than just a density theorem for top-prime marks, as a genuine
needed arithmetic input for this receiver.
