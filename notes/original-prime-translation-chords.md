# Prime translations on a saturated table of true chords

**Proved.** The cost \(\sigma^{-4}\) in the
[raw four-chord sieve](../checkpoints/original-zero-raw-four-chords.md)
can be replaced by \(\sigma^{-2}\) at **sufficiently large fixed
order**, losing an arbitrarily small fixed power. The order depends
on that power. Instead of hoping for enough repeated multiples of
each prime, take one actual chord per prime and use it to shift
**every** point of a larger signed sumset. The sample and the
targets then belong to two different sets. Scalar eighth moment
**OPEN**.

## 1. A prime-translation lemma

Fix \(0<\zeta<1/2,\ C>0\). There exists a fixed integer \(s\)
with the following property. Let \(R\to\infty\), let
\({\cal K}\) be the set of primes in \([R,2R]\), and take
a table \(B=\{v_p:p\in{\cal K}'\subseteq{\cal K}\}\) of
\(m\) **distinct** pairs satisfying:
1. \(v_p\in(p\mathbb Z)^2,\quad \|v_p\|_\infty\le R^C\);
2. every affine line contains at most \(R^{o(1)}\) points of \(B\).

If \(m\ge R^\zeta\), then
\[
                     |s(B-B)|>m^2R^{-\zeta}.
\]
In particular, for \(v_p=(p,g_p)\), suppose for \(1\le j\le 2s\)
any two sums of \(j\) table points with
equal first coordinate have equal second coordinate, repetitions
allowed. Then \(m<R^{1/2+\zeta}\): the first projection on
\(s(B-B)\) is injective with \(O_s(R)\) values.

Suppose the growth assertion fails for \(m\ge R^\zeta\). Take \(0<\epsilon<\zeta/10\).
Set \(A_*=B-B\), and take \(V=u A_*\) at a fixed dyadic
\(u\) with
\[
       N=|V|,\qquad |V-V|=|2V|\le N R^\epsilon .
\]
Indeed take \(s=2^{\lceil 2/\epsilon\rceil+1}\),
so for dyadic \(u\le s\) one has
\(|u A_*|\le m^2R^{-\zeta}\). Successive increases all exceeding
\(R^\epsilon\) are impossible. Also \(|W|=|V+B|\le |2V|\)
by shifting by a point of \(B\), and \(m\le N\le m^2R^{-\zeta}\).

Uniformly sample \(K=\lfloor N R^{-3\epsilon}\rfloor\) distinct
points of **\(W\)**. For each target \(x\in V\), its \(m\)
distinct translates \(x+v_p\) belong to \(W\), one for each
assigned prime. The number sampled has hypergeometric mean
\[
       K m/|W|\gg m R^{-4\epsilon}\gg \sqrt K R^{\zeta/2-5\epsilon/2}
\]
up to an absolute constant, and variance at most that mean by
negative covariance. By Chebyshev and averaging, one sample works
for at least half of \(V\), each of those targets hitting at least
half that mean in **distinct** primes.

As in [the characteristic polynomial proof](../checkpoints/original-zero-raw-four-chords.md#3-force-a-low-degree-curve-on-this-table),
a nonzero integer polynomial of degree \(D\ll\sqrt K\) and coefficient
height \(R^{O_{C,s}(D)}\) vanishes on the sample. More explicitly,
choose \(2K\) monomials of degree at most \(D=\lceil 2\sqrt K\rceil\)
and coefficients from \([0,R^{C_1D}]\cap\mathbb Z\). Each evaluation
at one sampled point is bounded by \(R^{(C_1+O_{C,s}(1))D}\).
Take \(C_1\) large and pigeonhole the \(K\) integer evaluations.
For each successful target \(x\), each matched prime divides the
polynomial's value at \(x\) since \(v_p\in(p\mathbb Z)^2\).
There are more than \(D\) such primes by a power of \(R\).
Their product forces that value to be zero. This is not an
interpolation on the original \(m\) individual chords.

An irreducible nonlinear component of degree \(e\) contains at most
\(1+e\sqrt{|V-V|}\) points of \(V\): compare with each nonzero
translate by Bézout, using that a translation period would give a
whole line. For any line \(\ell\),
\[
              |V\cap\ell|\le R^{o(1)}\, |W|/m.
\]
Indeed there are at least \(m R^{-o(1)}\) distinct translates
of that parallel class by \(B\), by property 2, and the corresponding
translates of \(V\cap\ell\) are disjoint. A complex line with fewer
than two real points is harmless as well. This step does **not**
presume that divisibility or the line cap holds on the enlarged
table \(V\). Summing degrees over all components, their total fraction
of \(V\) is bounded by a constant times
\[
 \frac DN+\frac {D R^{\epsilon/2}}{\sqrt N}
    + \frac{D R^{\epsilon+o(1)}}m
 \ll \frac DN+R^{-\epsilon}
    +R^{-\zeta/2-\epsilon/2+o(1)}
 =o(1).
\]
This contradicts the coverage of at least half of \(V\).

## 2. Two true vertical expansions

Let \(X\subset[-M,M]\cap\mathbb Z,\ |X|=n\),
\(n^2\le M\le n^{C_0}\) with \(C_0\) fixed (enlarge to \(n^2\)
if necessary). Put \(\sigma=n^2/M\). Let \(f\) be an integral
cubic of degree three, coefficients of polynomial height. For
\(d\) a positive integer, \(H\) real and \(\eta>0\) fixed, suppose
\[
                n^{1+\eta}\sigma^{-3}\le H,\qquad dH\le 2M.
\]
Use the actual positive chords
\[
 G=\{(x-y,f(x)-f(y)):x,y\in X,\ x-y=dj,\ 1\le j\le H\},
 \quad Z_s^f=\{v:(0,v)\in sG-sG\}.
\]
For every fixed \(\xi>0\), at a sufficiently large **fixed**
\(s=s(C_0,\eta,\xi)\) and for large \(n\),
\[
   \boxed{|Z_s^f|\ge H\sigma^3 n^{-\xi},\qquad
    |(s+1)G-sG|\ge H^2\sigma^4n^{-\xi}.}                         \tag{3}
\]
The coefficient height exponent can be included in \(C_0\).
As in the four-chord theorem, one can forbid
\(O(\sigma H n^{-\eta'})\) ordered physical chords, \(\eta'>0\)
fixed, and/or insist that chords be within classes of a partition into
at most \(n^{o(1)}M/H\) classes with within-class differences
in \(d[-H,H]\) (multiples of \(d\)).

For the square let \(Z_s^{[2]}\) be the **full** set of differences of
two \(s\)-term square sums at identical raw sums on \(X\).
For the same parameters one has
\[
                       |Z_{2s}^{[2]}|\ge H\sigma^3n^{-\xi}.         \tag{4}
\]
No assertion restricting the signed presentations in (4) to
within-class chords is intended.

Here is the proof of both statements. Fix \(0<\rho<\min(\eta,\xi)\),
take \(R=\sigma^{-2} n^\rho\) and the set of multipliers of §1.
Use a sufficiently small fixed \(\zeta>0\) in terms of \(\rho,C_0\)
so that
\[
        n^{-o(1)}\sigma R
         = R^{1/2} n^{\rho/2-o(1)}\ge R^{1/2+\zeta}.
\]
Indeed \(n^\rho\le R\le n^{O_{C_0}(1)}\).
For each \(k\in{\cal K}\) there are at least
\(\sigma H n^{-o(1)}/k\) positive chords \(x-y=dkD\) before
deletion. Use Cauchy on the \(O(Mk/H)\) cells given by intervals of
length \(dH\) and residues modulo \(dk\), subtract the diagonal and
order. In the partition version subdivide the given classes by
residues of \((x-x_0)/d\bmod k\) using one true base per class.
The diagonal is negligible by
\(\sigma H/R\ge n^{1+\eta-\rho}\). Summing supplies
\(\ge \sigma H n^{-o(1)}\) incidences. Each physical chord participates
for only divisor-many \(k\)'s, so the optional deletion is harmless.

Suppose the first estimate of (3) or (4) failed, with \(Z\) the
corresponding vertical for \(s\) at least twice the order in §1.
Use the appropriate chord function \(F=f\) or \(x^2\).
Remove raw gaps of multiplicity at least three for the cubic and at
least two for the square. This costs at most \(n^{o(1)}|Z|\)
incidences by
[the cubic factorization](../checkpoints/original-zero-raw-four-chords.md#2-build-a-dense-table-of-true-chords-without-assuming-rough-gaps-have-divisors)
or [the one-base square argument](original-excess-joint-returns.md#2-a-true-square-vertical-without-counting-repeated-gaps-twice).
Remove all \(D\) for which \(dD\) divides a nonzero member of
the dilation \(2\cdot Z\). This costs at most
\[
       n^{o(1)}R|Z|\le \sigma H n^{\rho-\xi+o(1)}
\]
further incidences by the divisor bound and the remaining bounded
multiplicity. Thus some surviving \(D\le H/R\) supports a table
\[
     B=\{(k,(F(x)-F(y))/(dD)):x-y=dDk\},\qquad
           |B|\ge n^{-o(1)}\sigma R,
\]
selecting just one actual chord per key. The divisibility in §1
is automatic. The equal-sum hypothesis in §1 holds because after restoring \(dD\)
any violation would give a forbidden vertical; pad equal words
with identical terms if necessary. For the square, \(j\) chords
on either side give two words of \(2j\) actual roots.

Finally every affine line costs \(n^{o(1)}=R^{o(1)}\) points.
Through two integer table points its equation has polynomial height;
a nonzero intercept forces the keys to divide a fixed nonzero integer.
At zero intercept for cubics use the
[true Eisenstein norm](../checkpoints/original-zero-raw-four-chords.md#4-true-slopes-and-translated-curves).
For squares a common slope gives \(x+y=x'+y'\) and the nonzero
vertical \((dD)^2(k^2-k'^2)/2\), excluded by the deletion.
This proves the line cap and contradicts §1. In particular (4)
uses the actual square comparison between the two **positive** pairs.

For the second estimate in (3), run the first with a smaller loss
\(\xi/2\) and use the last step of the four-chord argument:
the number \(N_0\) of admitted physical chords is
\(\ge\sigma Hn^{-o(1)}\) by the same cell count at \(k=1\).
If at least \(N_0/4\) distinct raw readings occur, translate the
vertical by one chord per reading. Otherwise (3) of that proof
and Cauchy give the product of the number of readings and
\(|Z_1^f|\) at least \(N_0^2 n^{-o(1)}\). In each case the stated
bound follows, since \(0<\sigma\le1\).

See [the height and return consequences](../checkpoints/original-prime-translation-chords.md)
and [finite audit](../experiments/original_prime_translation_chords.py).
