# Exact crossed common edges and two-owner normalized synchronization cuts

These bounds describe actual candidate overlaps of the
[own-state Grams](actual-own-pair-state-gram-across-square-primes.md).
They do not follow merely from common vertex membership,
and the positive state-Gram extraction does not force
their hypotheses. All roots below are real members of
the same finite input, on a common nonzero-sign injective
piece of \(f(X)=X^3+kX\), at polynomial height \(M\).

## 1. A genuinely crossed common edge is thin at the original sixth scale

Let \(X=(p;x,u),Y=(p;y,v)\) be real own states.
Suppose two distinct actual native square primes \(s,q\)
give the following two **exact** completions:
\[
 \begin{array}{ll}
 s:&(x,y),(c,d)\text{ in the sign pattern }
    f(x)-f(y)-f(u)+f(v)+f(c)-f(d)=0,\\
   &s^2\mid x-y,\ c-u,\ d-v,\\
 q:&-f(x)+f(y)+f(u)-f(v)+f(a)-f(b)=0,\\
   &q^2\mid u-v,\ a-x,\ b-y.
 \end{array}
\]
Thus \(q\) is the orientation-reversed state Gram,
not a repeated same-orientation \(x,y\) square match.
The own \(p\) partners are genuinely nonzero, including
\(x-u\) and \(y-v\), and both complete partner chords
\((c,d),(b,a)\) have nonzero score. The native square
gaps are assumed nonzero as well. The two individual
hexagons may each be six-distinct; the upper below does
not require all eight roots to be distinct.

Expose \(c,d\) in \(n^2\) ways. Their actual nonzero
score \(L=f(c)-f(d)=f(b)-f(a)\) fixes \((b,a)\)
in divisor-many ways. Fix the two native labels.
Now the actual lengths of the two anchor chords satisfy
\[
 \begin{split}
  h_x=x-y&\equiv0\pmod{s^2},
      &h_x&\equiv a-b\pmod{q^2},\\
  h_u=u-v&\equiv0\pmod{q^2},
      &h_u&\equiv c-d\pmod{s^2}.
 \end{split}
\]
The genuine height and \(q^2s^2>2M\) fix each
ordinary length uniquely by CRT in its physical
interval (enlarge the fixed numerical constant when
using the affine-normalized height).
With \(S_x=x+y,S_u=u+v\), the exact equation is
\[
 3h_x S_x^2-3h_u S_u^2=
         -4L-\Phi_k(h_x)+\Phi_k(h_u),\qquad
                       \Phi_k(h)=h^3+4kh.
\]
A nonzero right side is a polynomial-height nonzero
binary norm, so fixes the four actual anchor roots
in divisor-many ways. After these real roots, the
native own \(p\) attaches by the genuine nonzero
gap \(x-u\); there is no full \(P\) factor.

The entire homogeneous exception costs only
\(O(M^\eta n^2)\) without supplying either square
label. Expose \(x,y\) (so \(h_x,S_x\) are known).
The nonzero lengths then have the same signed
squareclass, so uniquely write
\(h_x=g i^2,h_u=g j^2\) with positive coprime
\(i,j\) and signed nonzero integer \(g\).
The common sign of the centers gives
\(S_x=jT,S_u=iT\).
The divisibility \(i^2\mid h_x,\ j\mid S_x\) fixes
\(i,j,g,T\) in divisor-many ways and recovers \(u,v\).
They determine the exact nonzero \(L\), both complete
partner chords by the binary divisor bound, and
both square labels by their nonzero real anchor gaps.

Consequently the total crossed count is
\[
               O_\eta(M^\eta n^2(1+\#\{(q,s)\})).
\]
In a band \(q,s\asymp Q=n^{1/2+\beta}\) it is at most
\(M^\eta n^{3+2\beta}\).
Restricting to \(|q-s|\ll Q/n^\lambda\) gives
at most \(M^\eta n^{3+2\beta-\lambda}\);
if both are in one supplied interval of that width,
it is \(M^\eta n^{3+2\beta-2\lambda}\).
Here one uses just the count of integer candidate
labels; no assertion about prime gaps is needed.
These are comparisons at the **original** sixth scale.
They are not automatically at the smaller output weight
of the state-Gram projection.

If the two partner pairs are literally reversed,
\(a=d,\ b=c\), the original \(s\)-hexagon on
\(x,y,u,v,c,d\) already has an entire second actual
\(q^2\)-matching and has zero whole ordinary defect by
CRT. The [defect-pruned state overlap](whole-ordinary-defect-prune-in-state-gram.md)
therefore prevents this particular trivial crossed case,
but does not force an alternative crossed completion.

## 2. Two full normalized mate lengths and one normalized score

Fix the two actual distinct owners \(u,v\), and suppose
two distinct real native primes \(q,s\) preserve the
**individual normalized gaps** \(a,b\ne0\):
\[
                  c_r=u+r^2a,\quad d_r=v+r^2b
                               \quad (r=q,s).
\]
Assume also equality of the exact **normalized combined
score**
\[
 \frac{f(c_q)-f(u)-f(d_q)+f(v)}{q^2}
       =
 \frac{f(c_s)-f(u)-f(d_s)+f(v)}{s^2}.
\]
These three equalities are strong hypotheses, not
current conclusions of state reuse (its small tags
yield congruences only).

Subtract the cubic Taylor expansions and divide
by \(q^2-s^2\ne0\). The exact result is
\[
        3u a^2-3v b^2+(q^2+s^2)(a^3-b^3)=0.
\]
As \(u\ne v\), \(a=b\ne0\) is impossible.
Write \(a=g i,b=g j\) with \(g>0\) and coprime
signed \(i,j\), and let \(h=i-j\ne0\).
Reducing the last equation, after division by
\(g^2\), modulo \(h\), gives \(h\mid3(u-v)\).
For each such \(h\) we must have
\[
 3j^2+3hj+h^2\ \mid\
             3[(u-v)j^2+2u h j+u h^2].
\]
These two quadratic polynomials in \(j\) are coprime:
the first is definite and its two roots are complex
conjugates. Any common root would force proportionality
over the reals, whose linear and quadratic coefficients
would require \(2u=u-v\), i.e. \(u=-v\), forbidden by
the common nonzero-sign condition.
Their nonzero resultant therefore places the first
quadratic value on a divisor menu, by the integral
resultant Bézout identity. Each value fixes \(j\)
up to two choices. Then \(g(q^2+s^2)\) is exactly fixed
and nonzero. Divisor-count \(g\), and use the standard
integer sum-of-two-squares divisor bound for \(q,s\).
This proves \(M^\eta\) actual possibilities per fixed
\(u,v\), or \(M^\eta n^2\) globally, without a full
prime-band cost. This proof works for fixed depressed
cubic \(k\) as the linear term cancelled in subtraction.

A local strengthening needs only **one** individual
normalized gap shared. Suppose the owners and both real
mate branches are on a long same-sign region where
\(f'\gg M^2\), the normalized gaps have size \(\le K\),
and \(Q^2K\ll M\). If \(a\) is shared and the normalized
combined scores are exactly equal, varying \(r^2\)
from \(s^2\) to \(q^2\) while keeping both gaps at their
\(s\) values changes the normalized score by at most
\(O(|q^2-s^2| M K^2)\) by its exact Taylor polynomial.
Varying the other integer gap by one at fixed \(q\)
changes that score by \(\gg M^2\), by the mean value
theorem on its actual long branch.
Thus under \(|q^2-s^2|K^2=o(M)\), the other gap
must also be shared, and the preceding divisor cut
applies. In the nearby-band regime a sufficient
condition is \(K^2=o(M n^\lambda/Q^2)\).
Here the mixed interim branch is required to remain
long, as it does for sufficiently nearby primes if
its actual \(s\)-mate was in the long same-sign piece.
No exact normalized score agreement is asserted.

## 3. Individual exact score tags and a joint difference code

For one fixed actual owner \(u\), an advertised
**nonzero exact normalized mate score**
\(R=(f(c)-f(u))/q^2\) has only \(M^\eta\) real
\((q,c)\) lifts. Indeed \(a=(c-u)/q^2\ne0\) divides
\(R\); for each signed divisor, \(R/a\) fixes \(c-u\)
by a quadratic equation, and hence \(q^2\).
Thus treating that full exact numeric score as a
small freely reusable tag across polynomially many
prime labels is not justified.

For two fixed distinct owners \(u,v\), there is also
a useful exact **difference** code. Supply the signed
ordinary difference of the two normalized gaps
\(J=(c-u-d+v)/q^2\) and their nonzero normalized
scalar difference
\(R=(f(c)-f(u)-f(d)+f(v))/q^2\).
Write \(U=u-v\ne0\),
\(Q_0=(f(u)-f(v))/U\), and suppose \(c\ne d\).
Then \(c-d=U+q^2J\) divides
\(U(JQ_0-R)\), by reducing
\(f(c)-f(d)=UQ_0+q^2R\) modulo \(c-d\).
If \(J\ne0\) and the latter integer is nonzero,
its divisors fix \(c-d\), then \(q\), and the
actual chord by its prescribed nonzero score.
If \(J\ne0\) and \(R=JQ_0\), the exact cofactor
\(c^2+cd+d^2+k=Q_0\) is fixed. This is a nonzero
definite binary norm after subtracting \(k\);
enumerate \(c,d\) by divisors and \(q\) by a
genuine nonzero square-mate gap. If \(J=0\) the
two owners are translated by the common nonzero
\(q^2a\), giving
\(R=3U a(u+v+q^2a)\); the signed divisor \(a\)
fixes \(q\), then both actual mates.
So for supplied \(R,J\) the actual completions
over all \(q\)'s are divisor-thin; the proof does
not produce small joint support for the two labels.
