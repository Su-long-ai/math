# Every mixed real/congruence grid in the critical low-fold model

**PROVED, conditional on the near-sixth low-fold model.** Let \(n\to\infty\),
\(f(x)=a x^3+b x^2+c x+e\) fixed integral with \(a\ne0\), and
\[
 X\subset [-M,M]\cap\mathbb Z,\quad |X|=n,\quad M=n^{2+o(1)},\qquad
 S=f(X),\qquad |kS|\le n^{2+o(1)}\quad(k\ge1\text{ fixed}).                    \tag{1}
\]
The [scalar inverse argument](original-short-bohr-rank-and-single-log-eighth-saving.md#3-back-to-the-full-unrestricted-scalar-moment)
forces this model after extraction from \(T_8=n^{6-o(1)}\) at critical
height. It is not asserted for arbitrary \(n^{5+\delta}\) excess.
Write \(L=n^{o(1)}\) for a changing subpower factor. Fix an integer
\(\ell\ge2\), constants \(C,A>0\), and put
\[
 Z=\ell S-\ell S,\quad
 Z_{K,D}=Z\cap D\mathbb Z\cap[-A M^2KD,A M^2KD],\qquad
 m_h=|\{x\in X:x+h\in X\}|.
\]
The following bounds hold **simultaneously** for \(1\le D\le n^C\),
\(D\) any integer, and every real \(K\ge1\):
\[
 \boxed{\quad |Z_{K,D}|\le L\max(n,K),\qquad
       \sum_{0<|j|\le K} m_{Dj}^2\le L\max(n,K) .\quad}                       \tag{2}
\]
In the second bound \(j\) is integral. The same first bound holds for
any translate of the sieve window, i.e. a prescribed residue and a
prescribed real interval of the same length. In the range \(n\le K\le M/D\),
(2) has the optimal exponent:
\[
             L^{-1} K\le \sum_{0<|j|\le K} m_{Dj}\le L K                     \tag{3}
\]
for \(K\ge n^{1+\eta}\) with any fixed \(\eta>0\); the upper bound holds
already at \(K=n\). When the window is large enough in terms of \(f\),
this also gives \(|Z_{K,D}|\ge L^{-1}K\) there.

Concrete consequences:

* For \(D\le n\), the total number of **nonzero** actual raw differences,
  with multiplicities, divisible by \(D\) is at most \(L n^2/D\).
  No exceptional bank of primes or composite moduli is removed.
* For **every** \(D\ge n^{1+\eta}\), one can make \(X\to\mathbb Z/D\)
  injective by deleting at most \(L n^{3/2}/\sqrt D\) true roots.
  In particular for every \(q\ge n^{1/2+\eta}\), prime or not, the
  number of genuine off-diagonal collisions modulo \(q^2\) is
  \(\le L n^{3/2}/q\). The deletion may depend on the modulus.
* For every nonzero \(h\), \(m_h\le L\sqrt n\). For any list of \(J\)
  allowed nonzero indices in \([-K,K]\), the total multiplicity of
  their \(D\)-multiples is at most \(L\sqrt{J\max(n,K)}\).
* In the special case \(D=1\), the number of genuine ordered distinct
  pairs at distance at most \(K\le n^{1-\eta}\) is at most
  \(L\sqrt{nK}\). Thus very short physical pairs are power-sparse
  even among just \(n\) roots, not merely among all \(n^2\) pairs.

## 1. Enough actual score cells, with no averaging over moduli

We use the [common-pitch whole eighth estimate](original-common-pitch-raw-rows-square-root-eighth.md).
If \(B\subset X\) lies in \(R\) rows of common positive integer pitch
and length \(J\), Cauchy on its fourfold score sums gives
\[
 \frac{|B|^8}{|4S|}\le T_8(B)\le L |B|^4 R(R+J),
 \qquad |B|^4\le L n^2 R(R+J).                                                \tag{4}
\]
Consequently \(X\) cannot have substantial mass on a low shell:
\(|X\cap[-T,T]|\le L n^{1/2}(1+T)^{1/4}\) by taking pitch one.
Nor can it have substantial mass near a singular residue uniformly in \(D\).
For any integer \(g\mid D\), the set where \(g\mid f'(x)\) lies in at most
\(2^{\omega(g)}\) progressions of common pitch \(\gg_f \sqrt g\).
Indeed for \(p^e\Vert g\), factor \(f'\) over \(\overline{\mathbb Q}_p\).
At least one of the two roots has distance at most
\(p^{-\lceil(e-v_p(3a))_+/2\rceil}\) from \(x\), whenever the exponent
is positive. Each corresponding ball meets the integers in at most one
residue of that precision. Multiply the pitches and use CRT.
Hence (4) gives
\[
          |\{x\in X:g\mid f'(x)\}|
               \le L n^{1/2}(1+M/\sqrt g)^{1/4}.                             \tag{5}
\]
Only \(L\) divisors occur, uniformly for \(D\le n^C\).

Discarding a vanishing fraction for each fixed grid, we can therefore
work on a same-sign dyadic shell of \(n^{1-o(1)}\) true roots on which
\(|x|\ge M/L\) and \(\gcd(f'(x),D)\le L\). Indeed use the two bounds
first at any fixed power cutoffs, then let the cutoffs shrink sufficiently
slowly; a largest surviving shell suffices. Only the *proof* selects
such a shell. The kernels in (2) are formed using the original \(X\).

On that shell the cells \((\lfloor x/(KD)\rfloor,x\bmod D)\) are rows
of length \(\le\lceil K\rceil+1\). By (4) there are at least
\(L^{-1}\min(n,n^2/K)\) occupied cells.
One score cell
\[
             \left(\left\lfloor f(x)/(M^2KD)\right\rfloor,\ f(x)\bmod D\right)
\]
meets at most \(L\) of these raw cells. In fact the inverse physical
window has length \(O_f(L KD)\) by the derivative lower bound.
The number of relevant raw residues modulo \(D\) is at most \(L\):
fix \(g=\gcd(f'(x),D)\le L\). At \(p^d\Vert D,\ t=v_p(g)<d\),
if \(f(x)\equiv v\bmod p^d\), some root of \(f-v\) lies within
\(p^{-(d-t)}\) of \(x\), by the product rule over the algebraic closure:
\[
    v_p(f'(x))\ \ge\ v_p(f(x)-v)-
                    \max_{\alpha:f(\alpha)=v} v_p(x-\alpha).
\]
Exact zeros already suffice. Thus at most \(3p^t\) residues modulo
\(p^d\) occur; for \(t=d\) the bound is immediate. Multiplying and
summing over \(g\) proves the assertion. This is the
[local derivative inverse](../notes/composite-prefix-conductor-and-full-eighth.md)
at ordinary precision, now with (5) paying the high conductors.

Select one actual representative score from each occupied score cell,
thinning the integer window indices to one residue modulo
\(\lceil 2A+3\rceil\) if needed. There are still at least
\(L^{-1}\min(n,n^2/K)\) representatives. Adding any one of them to any
member of \(Z_{K,D}\) is injective on these pairs: different residues
remain different, and for equal residues the real windows are separated
by more than \(2A M^2KD\). All sums lie in \(S+Z\), of size at most
\(L n^2\) by (1) and Plünnecke–Ruzsa applied to \(2S\)
(\(|2S|\ge L^{-1}n^2\) by the fourth moment). This proves the first
bound of (2); the same separation proves the translated version.

## 2. The true raw correlation is paid by the same short kernel

For \(h=Dj,\ 0<|j|\le K\), consider all ordered pairs of genuine
\(h\)-chords, based at \(x,y\). Their score difference is
\[
             z=h(x-y)\big(3a(x+y+h)+2b\big).
\]
It belongs to \(Z_{K,D}\) with a sufficiently large fixed window constant
by the mean value theorem and integrality. For \(z\ne0\) there are at most
\(L\) triples \((h,x,y)\), by choosing signed divisors and then solving
two linear equations. For \(z=0\), each base \(x\) and nonzero \(h\) have
at most two possible \(y\)'s. Moreover, the total number of such single
chords is at most \(L |Z_{K,D}|+O_f(1)\): their individual score gaps
also lie in the kernel and the nonzero ones are represented by divisor-many
pairs. For the last \(O_f(1)\), \(f(x+h)=f(x)\) with \(h\ne0\) has
boundedly many integer solutions because the real cubic is strictly
monotone on either far tail with disjoint extreme ranges.
This proves the second half of (2) including signed inputs and without
requiring both chords to lie in a common sign shell.

For (3), the number of occupied raw cells is at most
\(D(2M/(KD)+2)\ll M/K\) in the indicated range. The number of
ordered pairs in these cells is at least \(n^2/(O(M/K))\) by Cauchy.
Subtract \(n\) for the diagonal. Every surviving pair contributes to the
sum in (3), which gives the claimed lower bound using \(M=n^{2+o(1)}\)
and \(K\ge n^{1+\eta}\). The upper bounds follow by Cauchy from (2);
for \(D\le n\) use \(K=\max(1,2M/D)\), and similarly for larger \(D\)
(the count is zero once \(D>2M\)). The single-gap estimate takes
\(D=|h|,\ K=1\). For injectivity delete at most one endpoint per
off-diagonal pair.

**Limits.** The diagonal at \(K\ll n\) prevents the same lower-bound
argument there. The all-modulus bound is not the stronger
\(n^2/D\) at every \(D>n\): typical prime-power projection can still
improve that range. In particular deleting roots separately for each
modulus does not make them simultaneously injective on all moduli.
The fifth-scale dilation \(X=n[1,n]\) has \(\gg n^2\) nonzero
collisions at \(D=n\), so the assumption (1) cannot be dropped merely
because the raw height is critical.