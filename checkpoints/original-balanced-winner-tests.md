# The balanced winner at arbitrary real shifts and native grids

**PROVED on the stated hereditary input.** The unrestricted cubic
eighth-moment target is **OPEN**. This concerns large values of the
actual octet response, including signed markings, not the count of all
matched octets at the identity. The last section gives a near-sixth
calibration with real cubic lifts modulo a native prime square; the
integer scoring rule in that calibration is deliberately **not** cubic.

## 1. True displacement tails down to the independent four-word scale

Take \(n=|A|\), \(A\subset[-M,M]\cap\mathbb Z\), \(M\le n^{O(1)}\);
\(f\) is a fixed integral cubic. Let \(T=\int|F|^8\), where
\(F(v)=\sum_A e(vf(x))\). Assume \(T(B)\le T(|B|/n)^p\) on every
subset, for some fixed \(4<p<8\). This can be imposed in a contradiction
sequence by maximizing the ratio on nonempty subsets with e.g. \(p=5\);
see [the extremal reduction](original-extremal-shore-expansion-and-physical-deficit.md).
It need not hold on the old alphabet before that choice.

For each of the actual \(T\) octets with
\(d=f_1+f_2-f_3-f_4=f_5+f_6-f_7-f_8\), assign a complex weight
\(c_\omega\) of modulus at most one. Write
\[
 W_c(t)=T^{-1}\sum_{\omega} c_\omega e(td),\qquad
 W_{\bf1}(t)=H(t)/T,\quad H(t)=\int |F(v)|^4|F(v+t)|^4\,dv.
\]
Put \(b=T/n^8\). Then for some even \(j=O_p(\log\log(9n))\)
\[
 \boxed{\quad
 \int_{\mathbb T}|W_c(t)|^j\,dt\ \ll_p\ b,\qquad
 \frac1q\sum_{a\bmod q}|W_c(t_0+a/q)|^j
            \ \ll_p\ b_q:=\frac1q\sum_{a\bmod q}|F(a/q)/n|^8 .
 \quad}                                                             \tag{1}
\]
The second estimate holds for every positive integer \(q\) and every
real \(t_0\). For **each** fixed \(\epsilon>0\), a sufficiently large
**fixed** even \(j\) gives the same claims with a factor \(n^\epsilon\).
Apply the [return operator, (5)–(6)](../notes/original-balanced-octet-return-operator.md)
with \(Y=f,\ K=1,\ s=4\). The exact comparator on a subgroup is the
modular return \(b_q\), and it includes the central tooth. More
generally a test on either side changes the comparator to the same
test integrated against \(|F/n|^8\). The mask and shift are fixed
during the average, not reselected per tooth.

For instance if \(T=n^{6-\gamma+o(1)}\), any threshold
\(\lambda=n^{-o(1)}\) satisfies
\[
                 |\{t:|W_c(t)|\ge\lambda\}|
                          \le n^{-2-\gamma+o(1)}.                    \tag{2}
\]
Use the fixed-order assertion for each \(\epsilon\), then send
\(\epsilon\) to zero. Compare [the previous eighth norm, (3)](original-physical-winner-eighth-and-angular-dispersion.md),
which for \(p=5\) gave the upper \(n^{-2+\gamma/2+o(1)}\)
at this threshold. The order has changed; (1) is **not** the stronger
exponent at order eight. At the indicated growing order the comparison
is constant-loss; the proof does not raise an uncontrolled subpower loss
in the amplitude to a growing power in (2).

For almost every prime \(q\asymp Q=n^{\beta+o(1)}\), fixed \(\beta>0\),
uniformly in the coset and the fixed marking,
\[
       \#\{a\bmod q:|W_c(t_0+a/q)|\ge n^{-o(1)}\}
                     \le n^{o(1)}(1+Q b).                           \tag{3}
\]
Indeed the mean of \(b_q\) over the primes is at most
\(b+n^{o(1)}/Q\), by counting the prime divisors of every nonzero
true score defect. Apply Markov with a slowly growing factor.
The same proof works for typical integers with the divisor bound.
For \(Q\asymp n\) we have \(Qb=o(1)\) by the fourth moment.
A small number of near-full teeth does not contradict one large
prescribed tooth, even when the latter is an actual physical winner.

## 2. Arbitrary translated physical carriers of the matched law

Write \(\nu\) for the probability law of \(d\) on those same octets.
For any finite nonempty integer set \(X\), put \(D=X-X\), and let
\(m\) be the maximum number of original roots with scores in a translate
of \(D\). For every translate,
\[
            \nu(h+X)\ll_p \frac{|D|}{|X|}\left(\frac mn\right)^{(p-4)/4}.
 \tag{4}
\]
Indeed use the test \(K=|\sum_{v\in D} e(vt)|^2\).
Its Fourier coefficients are at least \(|X|\) throughout \(D\):
for \(x-y\) use the \(|X|\) pairs \(x-z,y-z\).
Translate \(h+X\) into \(D\) by subtracting \(h+x_0\) for \(x_0\in X\).
The resulting weighted sum is bounded by \(\int KW_{\bf1}\) even
after the translation, since the modulation has modulus one and
the integrand is nonnegative. In (3) of the operator proof at zero,
the sum of the squared block sizes is at most \(mn|D|\).
Consequently \(\int KP\le (m/n)|D|\) and (2) there gives (4).

For any translate of a symmetric integer convex progression \(X\)
of rank \(o(\log n)\) and size \(N\le n^{3-\eta}\), this gives
\[
              \nu(h+X)\le n^{-\eta(p-4)/12+o(1)}.
\]
Indeed \(D\) lies in its doubled address body of size at most \(5^r N\)
by the usual lattice packing. Apply the
[sublogarithmic-rank cubic occupancy bound](original-all-sublog-rank-and-fixed-near-unit-width.md)
to that progression. This is an upper on actual matched mass,
not just on how many root scores occur. In particular for
\(T\ge n^{5+\delta}\), every translate of such a chart of size
\(\le n^8/T\) costs a fixed power, regardless of a choice of
middle amplitude. No such chart cover of the whole distribution has
been supplied.

## 3. A test of what the single-prime calculation cannot usefully forget

Here \(\ell>5\) is prime, \(n=\ell-1,\ k=\lfloor\sqrt\ell\rfloor\).
Take \(1\le i<\ell\), least residues
\[
 U_i=[i^2]_\ell,\quad V_i=[(i^3-i^2)/k]_\ell,\qquad
 Z_i=(1+\ell^4)U_i+(k+10\ell^5)V_i.
\]
The slash in the bracket is division in the field.
There are distinct integers \(x_i\in[1,\ell^2]\) with
\(x_i\equiv i\bmod \ell\) and \(x_i^3\equiv Z_i\bmod\ell^2\):
write \(x_i=i+\ell j\) and solve the one invertible linear equation
in \(j\bmod\ell\). The \(Z_i\) have height \(O(\ell^6)\).
Their four-against-four equalities are exactly integer equalities
on the two digits, since the second coefficient exceeds
\(4\ell\) times the first. The same holds for shorter words.
In particular every such octet also has exact **congruence** for the
genuine cubes on these same roots, to depth two.

Both binary sums and nonzero differences of the \(Z_i\) have bounded
multiplicity. Modulo \(\ell\) the digit plane is an invertible
linear transform of \((i^2,i^3)\). For a fixed pair sum \((r,s)\)
on the latter plane, \(l=i+j\) satisfies \(2s=-l^3+3rl\);
then \(ij=(l^2-r)/2\). For a nonzero difference \((r,s)\),
\(l=i-j\ne0\) satisfies \(l^4-4sl+3r^2=0\), and \(i+j=r/l\).
The same estimates apply to exact integer digit relations.
Thus \(T_4(Z)\ll n^2,\ T_8(Z)\ll n^6\), with the corresponding
bounds for every subset; \(T_8(Z)\gg n^6\) by Cauchy on the
\(O(n^2)\) possible digit four-sums. This gives the hereditary
inequality up to an absolute factor for \(p\le6\), not an assertion
of exact optimality.

Let \(W_Z\) denote the unmarked balanced response for these integer
scores, and set \(d_0=1/\ell^2\). Then
\[
 W_Z(d_0)\ge1-O(\ell^{-1}),\qquad
 \max_{1\le a<\ell} W_Z(d_0+a/\ell)\ll \ell^{-2}\log^8\ell .           \tag{5}
\]
The first follows by evenness and
\(\|(U_i+kV_i)/\ell^2\|=O(\ell^{-1/2})\), taking the cosine on each
lag. For the second, let \(D(u,v)=\sum_i e(uU_i+vV_i)\).
The scalar correlation divided by \(T_8(Z)\) is exactly the
correlation of \(|D|^4\) on the two-torus divided by the same number,
at displacement
\[
     ((1+\ell^4)(d_0+a/\ell), (k+10\ell^5)(d_0+a/\ell)).
\]
This is by the integer four-against-four equivalence above, not by
interpolating a shifted eighth moment from residue counts.
At least one displacement coordinate has distance
\(\gg\ell^{-1/2}\) from zero on the torus. In fact if
\(|a|_\ell<\sqrt\ell/4\) for the least absolute residue, then
\(k\le |ka|_\ell\le\ell/4\); otherwise use the first coordinate.
The corrections \(1/\ell^2,k/\ell^2\) are negligible.

On the \(\ell\)-grid, \(D\) has modulus at most \(2\sqrt\ell+1\)
away from the origin by the
[complete additive Weil bound](https://arxiv.org/pdf/2607.21259#page=4)
(degree two or three, nonconstant since the digit transform is
invertible, and deleting zero costs one). Interpolate each coordinate
by \(\ell^{-1}\sum_{j=0}^{\ell-1} e(jt)\): its modulus is
\(\le\min(1,1/(2\ell\|t\|))\), so the sum of its absolute values
over grid shifts is \(O(\log\ell)\). The origin term and all others
give \(|D|\ll\sqrt\ell\log^2\ell\) whenever either coordinate
has distance \(\gg\ell^{-1/2}\) from zero. At every point at least
one of the two shifted factors has this bound. Integrate the
other fourth power, \(O(\ell^2)\), on each part to get (5).

The distinction in this test is essential. The genuine cubes and
\(Z_i\) even have the **same** exponential sum at every
\(a/\ell+b/\ell^2\). The set of exact integer octets, and thus the
integral defining the winner, is **not** interchangeable between
them. This is a countermodel to relying only on bounded binary
multiplicity, depth-two congruence and the size of the integer
ledger; it is not a counterexample with true cubic scoring.
Indeed \(x_1=1,\ Z_1=1+\ell^4\), and for fixed \(0\le\eta<1\)
at most \(\ell^{(2+\eta)/3+o(1)}\) of the roots can even satisfy
\(|x_i^3-Z_i|\le\ell^{2+\eta}\): by congruence their actual cubes
then lie in a three-axis box with the two digit generators and
one \(\ell^2\)-generator of length \(O(\ell^\eta)\). Use the same
cubic occupancy estimate as in §2, now at fixed rank.
A next test is to preserve the full integer cubic relation in an
upper for the same retuned, signed return, rather than just control
how many neighbors can be high.

[Regression](../experiments/original_balanced_winner_walk.py): full
true octets, extra readings, a nonzero fixed marking, subgroup
and test identities, a fifth-scale dilation and the two-digit
calibration.
