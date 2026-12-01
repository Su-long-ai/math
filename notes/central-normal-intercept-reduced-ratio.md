# Divisor compression of the reduced third-digit intercept

The [small literal normal bound](small-literal-third-digit-normals.md)
can avoid a full normal factor when the actual intercept is central,
or more generally when its **reduced intercept ratio** is known.
This sums across all relevant true lane choices and all normals of
the given height. A generic small ratio list is not inferred.

Keep the true depth-two original score
\[
 D=f(x)-f(u)\ne0,\qquad
 f(y)+f(d)-f(c)-f(v)=D,qquad f(X)=X^3+kX .
\]
Fix the actual \((r,x,u)\). The primitive owner
ratio \(\alpha:\beta_0\) of its genuine low-covolume
rank-three normals is unique as a real rational
direction. It determines neither their scale, their
terminal coefficient, nor their intercept. Normalize
the sign once and write such a real normal as
\((j\alpha,j\beta_0,b_v,-b_v)\), with \(j>0\) and
\(\gcd(j,b_v)=1\) from primitiveness. For
\(h=v-d\ne0\), the native intercept congruence gives
the literal equation
\[
 j\{\alpha(y-x)+\beta_0(c-u)\}+b_v h=r^4 L
                                                     \tag{1}
\]
for some integer \(L\), whose magnitude is
\(O(B_0 M/Q^4)\) when the normal height is at most
\(B_0\) and \(r\asymp Q\). The signed variables
and all original matches retain their actual meanings.

At a fixed **reduced** intercept ratio \(L/j=L_0/j_0\),
write \(j=g j_0,L=g L_0\) with \(g>0\) and
\(\gcd(j_0,L_0)=1\), using \(j_0=1,L_0=0\) for the
central case. Then (1), with \(\gcd(g,b_v)=1\),
implies \(g\mid h\). Write \(h=g w\).
For each actual \(y\), put
\[
      R(y)=j_0(\beta_0 u-\alpha(y-x))+r^4 L_0 .
\]
The actual ordinary relation becomes
\[
                  j_0\beta_0 c=R(y)-b_v w .                 \tag{2}
\]
The actual terminal score \(V=f(y)-f(c)-D\ne0\) is
divisible by \(h\), and hence by \(w\). Thus
\[
  w\mid (j_0\beta_0)^3(f(y)-D)
          -R(y)^3-k(j_0\beta_0)^2 R(y) .                   \tag{3}
\]
For fixed ratio and actual \(y\), the right side is
independent of **both** the unknown common factor
\(g\) and the unknown real terminal coefficient \(b_v\).
As a polynomial in \(y\) it is not identically zero:
if it were, comparison of cubic coefficients in
\(f(y)-f(R(y)/(j_0\beta_0))=D\) gives slope one;
its quadratic coefficients force zero translation,
and then \(D=0\). The at most three exceptional
actual \(y\)'s simply cost \(O(M^\eta\mu)\) in total:
choose the genuine \(c\) from its original square
row and complete the resulting exact terminal score.
No lane enumeration is needed for these exceptions.

Otherwise (3) fixes \(w\) at divisor cost after the
actual \(y\) is known. Choose the integer \(b_v\) in
\(O(B_0)\) ways. Equation (2) then fixes \(c\) and
the nonzero exact \(V\). Now \(g\mid h\mid V\), so
there are only divisor-many true common factors
\(g\). This fixes \(h\) and the real terminal
chord by the actual cubic equation. Equivalently
one may try only the true \(c\)'s in its original
\(r^2\)-row instead of listing all \(b_v\)'s, since
\(w\ne0\).

There are at most \(\mu\) actual \(y\)'s. The
source bound across all actual lane choices for
one reduced intercept ratio, at fixed \((r,x,u)\),
is therefore
\[
                    O(M^\eta \mu\min(B_0,\mu)).
\]
The same bound times \(J\) holds for an adaptively
supplied \(J\)-menu of these actual rational ratios
at the fixed anchor and native prime; the own
prime attaches from the actual nonzero owner gap,
or may already be named. Over all genuine labels
and actual anchors this is
\[
                    O(M^\eta J n^3 B_0).
\]
In particular the entire central part of such
normals costs \(O(M^\eta n^3 B_0)\), instead of the
quadratic dependence from enumerating both scale
and terminal coefficient. The central part
includes *all* the normals with \(B_0M\ll Q^4\)
by the independent intercept pitch, as well as
potentially many larger ones. In a source above
\(n^{3+\varepsilon-o(1)}\), a central band up to
\(B_0=n^{\varepsilon-\xi}\) is therefore paid
with fixed margin, without a supplied normal or
third-digit lane. For arbitrary intercepts the
possible rational values \(L/j\) can still be
numerous: simply listing all admissible numerators
and denominators gives no generic improvement.
