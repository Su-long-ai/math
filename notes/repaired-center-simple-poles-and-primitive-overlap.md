# Simple poles of the center quotient and overlap between two true re-pairings

This records two barriers to an algebraic shortcut in the
[outer-adaptive pole reduction](outer-adaptive-pole-obstruction.md):
the natural square relation is unramified at the wrong pole, and
adjacent physical gaps can create large common reduced denominators
across two re-pairings even when all disjoint score gcds are bounded.
Neither result concerns the mass of a scalar extremizer.

## 1. The forced square relation has no pole at infinity

Write one true two-positive, two-negative block as \((a,b;c,e)\).
Its score for \(f(X)=X^3+kX\) is \(d\ne0\), and its ordinary
defect is \(s=a+b-c-e\). The three partitions of the signed
roots \((a,b,-c,-e)\) into pairs have signed lengths
\[
 (a-c,b-e),\qquad (a-e,b-c),\qquad (a+b,-c-e).
\]
In every partition the signed length sum is \(s\). The three
respective differences of lengths are the Hadamard coordinates
\[
 Z=a-b-c+e,\qquad Y=a-b+c-e,\qquad X=a+b+c+e.
\]
If \(X_i\) is the relevant coordinate, then
\(u_i v_i=(s^2-X_i^2)/4\). The normalized true square-center
identity immediately gives
\[
  (\Gamma_i-s)(s^2-X_i^2)=\frac43(4d-s^3-4ks).
\]
Thus at fixed \(d,s\) there really is a forced rational square:
\[
                  X_i^2=s^2-
                    \frac{4(4d-s^3-4ks)}{3(\Gamma_i-s)}.     \tag{1}
\]
But the function of \(\Gamma_i\) on the right is **regular at
infinity**, with limiting value \(s^2\). In the reverse direction
its poles as a function of \(X_i\) are the two simple poles
at \(X_i=\pm s\) whenever \(s\ne0\) and the numerator is nonzero.
The corresponding two-variable Newton support has a horizontal
tie (valuation slope zero). None has the required ramification.
At a good odd prime dividing the true denominator, if \(s\) is
a unit then the right side of (1) is already a square in
\(\mathbb Q_p\) by the unit-root Hensel lemma, irrespective of
the denominator valuation. This unit case is the natural one
at large denominator primes in the two cross-sign partitions:
a prime dividing one of \(u,v\) and \(s=u+v\) also divides the
other actual gap. This is a separate shared-primitive-score
restriction, not information obtained from (1). If the ordinary
defect is exactly zero, the first-block count is at most \(n^3\)
by fixing three roots, already a fifth-scale mixed branch. The
zero-numerator case in (1) is likewise only a degeneration of
the displayed relation, not a generic pole.

## 2. Simple poles rule out a universal ramified rational parameter

This assertion is about algebraic identities of the fixed-score
fibre, not arithmetic points on its covers. In the first partition
take formal independent coordinates \(u,v,S\), where \(S=S_u\),
and the second actual center \(U=S_v\) satisfies
\[
        U^2=\frac{4d-u^3-v^3-4k(u+v)-3uS^2}{3v}.

\tag{2}
\]
On \(v\ne0\) the right side is cubic in \(u\) with nonzero
leading coefficient; it is not a square in
\(\mathbb C(u,v,S)\). Thus the function field given by (2)
is a quadratic field extension of \(\mathbb C(u,v,S)\).
Around \(u=0\) choose \(v,S\) generic and a nonzero formal
constant square root \(U_0\) of
\((4d-v^3-4kv)/(3v)\) in the coefficient field. Equation (2)
has a formal branch \(U=U_0+O(u)\) there. The first quotient
\[
                       \Gamma_1=S^2/v+U^2/u
\]
has valuation \(-1\) in this branch's discrete \(u\)-valuation.
This is also visible on the actual real positive fibre near
a generic boundary point: choose a small nonzero real \(v\)
with the sign of \(d\), so \(U_0^2>v^2\); then both endpoints
of that chord are positive. Choose \(S\) generically positive,
and perturb \(u=0\) to small nonzero real \(u\) to get distinct
positive roots. A universal identity on an open positive-real
piece is therefore not salvaged by the real sign restrictions.

For a **fixed** other block, all outer-supplied coefficients
are constants in the above valuation. If \(P(X)\) has pole
order \(j>0\) at infinity, then
\(v_u(P(\Gamma_1))=-j\). For **any** rational function \(y\)
of all four first-block coordinates, its formal valuations
are integral. If \(Q(Y)\) is a rational function whose poles
all have orders divisible by \(m\), then a defined value
\(Q(y)\) is either regular in this branch or has valuation
a negative multiple of \(m\): at a finite pole substitute
the integral-order difference \(y-y_0\), and at infinity
use the integral order of \(1/y\). Thus the universal equality
\(P(\Gamma_1)=Q(y)\) is impossible whenever \(m\nmid j\).
Similarly, a nontrivial polynomial \(\Phi(\Gamma_1,y)=0\)
with the
[ramified Newton support](outer-adaptive-pole-obstruction.md#3-a-bounded-degree-algebraic-curve-version)
is impossible for a nonzero rational-function parameter
\(y\): the supporting tie would have to occur at the integer
slope \(v_u(y)\), since the first valuation is \(-1\).
This does not exclude an arithmetically chosen rational
number \(y\) for individual points, nor a generically
ramified algebraic covering with no rational-function parameter.

There is an independent obstruction for the specific natural
alternate parameter \(\Gamma_2\). Along \(u=a-c=0\) one has
\(b-e=v\ne0\) and \(b+e=U_0\ne0\), while \(a=c=S/2\)
remains a free variable. The alternate quotient is regular
at the generic point of that divisor and restricts to
\[
                   \frac{(a+e)^2}{b-a}+
                   \frac{(b+a)^2}{a-e}.
\]
This is nonconstant in \(a\), because its first summand
has a pole at \(a=b\) with nonzero numerator. Hence
\(\Gamma_1,\Gamma_2\) are algebraically independent on
the fixed-score fibre: in any nonzero polynomial relation
the highest power of \(\Gamma_1\) has nonvanishing residue
coefficient (a nonzero constant-coefficient polynomial
of the transcendental restricted \(\Gamma_2\)), and so has
a uniquely lowest pole valuation. The same proof works
for any alternate rational label regular and nonconstant
on that divisor. It is not a statement of algebraic
independence of the finite integer points in one box.

## 3. Actual all-long, disjoint-score-primitive overlap

For the pure cubic, take the following **positive** roots
for an integer parameter \(t\) sufficiently large:
\[
\begin{array}{c|rrrr}
 &1&2&3&4\\ \hline
 x &2906t+688&2218t-688&20918t+844&20074t-844\\
 y &11446t-166&11612t+166&18766t-898&19664t+898 .
\end{array}
\]
They satisfy \(\sum_i x_i^3=\sum_i y_i^3\) identically.
For a simple exact construction, take
\[
 (S_1,S_2,S_3,S_4)=(2,16,9,15),\quad
 D=1281,\quad (H_1,H_2,H_3,H_4)=(344,422,-83,-449).
\]
The entries are \(D S_i t\pm H_i(t+2)\), with the groups
\(1,2\) positive and \(3,4\) negative. The two identities
\(\sum\epsilon_i S_i^3=\sum\epsilon_i S_iH_i^2=0\),
\(\epsilon=(1,1,-1,-1)\), prove the cubic equality by
expansion. All eight leading slopes are distinct and positive,
so all actual pairwise gaps are macroscopic for
\(t\asymp M\) with a suitable fixed ambient constant.
The [exact regression](../experiments/repaired_center_overlap_checks.py)
verifies that the leading power sums of two positive slots
do not match those of two negative slots for powers \(1,2,3\).
The full ordinary defect equals \(-15372t\). Finally when
\(t\equiv1\pmod {13}\), the distinguished first positive
triple has cube sum \(9\bmod13\), not an integer cube.
Thus all public nondegeneracy predicates can be retained.

For every pair of **disjoint actual opposite-sign chords**,
their two score polynomials are coprime over \(\mathbb Q[t]\);
the finite Euclidean checks in the regression check all such
choices, not just a single matching. Their evaluated integer
gcds consequently divide a fixed nonzero constant by polynomial
Bézout. This is stronger than small shared score gcds in any
one selected splitting.

Now take the first actual block \((x_1,x_2;y_1,y_3)\), with the
other four roots as its actual partner. Its two cross-sign
orderings give the displayed true lengths
\[
\begin{array}{c|cc}
 &u&v\\ \hline
 1 &-854(10t-1)&-42(394t-5)\\
 2 &-1586(10t-1)&-6(1538t+87).
\end{array}
\]
At \(t_0=1/10\), exactly \(x_1,y_1,y_3\) coincide at
\(4893/5\), while \(x_2=-2331/5\).
The other displayed roots are distinct and outside this
cluster. Thus in either row the companion gap and its center
are nonzero at \(t_0\), so its true quadratic numerator
\(uS_u^2+vS_v^2\) does not vanish there.
The regression verifies that it also does not share the
companion linear denominator root; again Bézout gives uniformly
bounded integer cancellation at specialization.
Consequently both reduced denominators are \(\asymp M^2\),
and their gcd is \(\asymp |10t-1|\asymp M\):
the other two linear factors have a fixed nonzero determinant.
The overlap is due to **adjacent** true chords sharing the
root \(x_1\), which cannot be put in the disjoint-score gcd cut.

It can even be made a common simple pole at one macroscopic
prime. Restrict to primes \(p=10t-1\equiv269\bmod1820\);
their positive fixed progression density gives arbitrarily
many such \(t\) in long proportional intervals.
Outside the fixed bad factors both \(\Gamma_1,\Gamma_2\)
then have valuation exactly \(-1\) at \(p\), and the unit
ratio \(\Gamma_1/\Gamma_2\) reduces to \(13/7\): multiply each
quotient by the common vanishing factor and compare the slopes
\(-854,-1586\) of their respective gap factors.
The residue is a nonsquare for this progression:
\(p\equiv9\pmod {13}\) makes \(13\) a square by reciprocity,
whereas \(p\equiv1\bmod4\) and \(p\equiv3\bmod7\) make \(7\)
a nonsquare. This supplies primitive actual examples outside
even equal-square-class synchronization between these
two re-pairings.

Taking \(\asymp\sqrt M\) accepted parameters in a suitable
proportional interval and forming the union of their actual
roots gives \(n\asymp\sqrt M\); ordinary Sidon padding is
possible if desired. Only \(O(n)\) displayed witnesses are
asserted. The outer block **changes** with \(t\), and one
outer coordinate already determines \(t\). The example
therefore disproves denominator coprimality as a pointwise
consequence of primitive disjoint scores, but it neither
obstructs arbitrary input-adapted codebooks at a fixed outer
block nor makes a claim about their extremal mass.
