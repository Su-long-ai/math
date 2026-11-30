# Two actual endpoint channels in the original mixed count

**An original mixed-scale ordinary-radical cut; not a bound for the entire
residual.** Write \(f(X)=X^3+kX,\ d\ne0,\ h\ne0\), \(p_h=(h^3+kh-d)/(3h)\)
and \(J=p_h[(p_h-k)^2+kh^2]\). For an actual signed endpoint \(x\) use
\[
 T_x(h)=J(h)-f(x)(d-f(x)),\quad Z_x(h)=27h^3T_x(h).
\]
Its two factors play different roles at their actual primes. Use the
[marked mixed setup](paired-both-open-four-exclusive-primes.md) and
its common-sign piece, eight distinct absolute roots, polynomial heights,
\(T\ge n^{5+\delta},\,n\ge M^\sigma\), and lower
\(T/(P(\log n)^{O(1)})\) with one marked block. Put \(P=n^a,Q=n^b,S=n^{b'}\)
and \(\gamma=1+\delta-a-b-b'>0\). Denote by
\(\operatorname{rad}_{\perp H}(V)\) the product of the distinct primes
dividing \(V\ne0\) but not the supplied nonzero integer mask \(H\).
This is **not** the odd-valuation part or largest prime of \(V\).

## 1. Exact channels and both-endpoint encoding

Take formal \(z,w\) with \(z+w=h,zw=p_h\); thus \(f(z)+f(w)=d\).
Since \(T_x=(f(x)-f(z))(f(x)-f(w))\), define the integer factors
\[
 \begin{split}
 A&=3h(x-z)(x-w)=f(x)-f(x-h)-d
       =3hx^2-3h^2x+h^3+kh-d,\\
 B&=9h^2(x^2+xz+z^2+k)(x^2+xw+w^2+k),\qquad Z_x=AB .
 \end{split}
\]
A useful cleared formula, also verifying integrality, is
\[
 B=d^2+h\{h(h^2+3x^2+4k)(h^2+3hx+3x^2+k)
                       -d(2h^2+3hx-3x^2-4k)\}.
\]
Here \(A(0,x)=-d,\ B(0,x)=d^2\). At nonzero \(h\), \(A\) has degree
two and \(B\) degree four in \(x\); with \(x\) fixed, \(A,B\) are
monic of degree three and six respectively in \(h\).

* A prescribed numerical \(A=\ell\ne-d\) has \(h\mid\ell+d\), then
  boundedly many \(x\). At \(\ell=-d\),
  \(3(2x-h)^2+h^2=-4k\), with \(h\ne0\). If \(-4k>0\) the
  positive definite norm gives \(M^{o(1)}\) pairs (factor in the
  Eisenstein integers); otherwise it has none. Thus every \(A\)-value
  has \(M^{o(1)}\) actual integer pairs \((h,x)\).
* For numerical \(B=\ell\ne d^2\), \(h\mid\ell-d^2\), then at
  most four \(x\). At \(\ell=d^2\) **for arbitrary \(k\)** use only
  the unconditional fact that fixing \(x\) gives at most six \(h\).
  This already disposes of the exceptional numerical level in all
  mixed estimates below.
* For \(k=0\) even this exceptional \(B\)-level is two-endpoint thin.
  Write \(h=gu,x=gv,(u,v)=1\). The exceptional equation becomes
  \[
   g^3 u(u^2+3v^2)(u^2+3uv+3v^2)=d(2u^2+3uv-3v^2).
  \]
  The two homogeneous forms have no common projective zero: on
  \(v=1\) their resultant (first, then second) is \(-8748\), with
  no common point at infinity. For primitive \((u,v)\) their gcd is
  bounded by a fixed constant, using the Bézout identities in both
  affine charts. The first, nonzero primitive form therefore divides
  a fixed nonzero multiple of \(d\). Pick \(u\) and the positive
  \(u^2+3v^2\) by divisors, then \(v,g\) have boundedly many choices.
  No analogous two-coordinate assertion is used at this exceptional
  level for \(k\ne0\).

The denominator is informative too. Write \(p_h=m/q\) in lowest
terms, \(q>0\), and \(g=\gcd(h,d)>0\). Then
\(q=3|h|/(\lambda g)\), \(\lambda\in\{1,3\}\), because
\(\gcd(h,h^3+kh-d)=g\). The numerator of
\(q^3 J=m[(m-kq)^2+kh^2q^2]\) is a unit at \(q\). In particular
\(\operatorname{den}J=q^3\) and the same holds for \(T_x\).
(If \(T_x=0\), necessarily \(q=1\).) The reduced numerator of \(T_x\)
differs from \(Z_x\) by the signed cube \({\rm sign}(h)(\lambda g)^3\)
in the sense \(Z_x={\rm sign}(h)(\lambda g)^3\operatorname{num}T_x\);
all these cube corrections lie in a divisor-size menu for fixed \(d\).
Similarly a nonzero \(\operatorname{num}(J(a)-J(b))\) alone traps the
two endpoints, since \(D(a,b)\mid27d^6\operatorname{num}(J(a)-J(b))\)
and [each exact \(D\)-value is thin](two-endpoint-virtual-edge-and-score-codes.md).

## 2. The actual mixed count: which prior information is paid for?

A fixed signed \((d,h,x)\) determines the other three actual roots in
\(M^{o(1)}\) ways by the nonzero signed three-pair-sum product
[exact horizontal completion](both-open-whole-defect-squareclass.md#3-exact-defect-fibres-after-summing-the-crossed-labels).
Every completed marked block has only divisor-many actual labels. A
nonzero polynomial-height integer supported on the primes of a fixed
polynomial-height mask has only \(M^{o(1)}\) possible values, by the
[truncated Rankin bound](anchored-invariant-mark-river.md). If its
outside radical is at most \(n^\tau\), enumerate this radical as an
integer once at cost \(O(n^\tau)\), and include its primes in the mask.
Its powers inside the actual tag need not be squarefree or bounded
in advance.

1. **Encode the marked (inner) endpoint after exposing the unrestricted
   outer block.** Choose the latter in at most \(n^4\) ordered ways.
   Any nonzero polynomial-height mask determined by these four roots
   is allowed, including their other actual tags, \(d\), and all their
   prime divisors. If desired, also allow the two *actual inner* \(q,s\)
   in the mask; coarse enumeration costs \(O(QS)\). For \(A\), or
   \(B\ne d^2\), an outside radical \(\le n^\tau\) now allows
   \(M^{o(1)}n^\tau\) tag values, \((h,x)\) pairs and completed
   marked blocks after fixing the supplied mask and labels. The total
   is \(M^{o(1)}n^4QS\,n^\tau\). Zeros use their numerical levels
   separately. For \(B=d^2\) there is **no** need to enumerate
   \(q,s\): choose \(x\in\pm A_{\rm input}\) in \(O(n)\) ways, then
   boundedly many \(h\), complete the roots, and read the genuine
   gap labels. This costs \(M^{o(1)}n^5\) overall. Consequently
   \(\tau<\gamma\) and \(a<\delta\) (with fixed slack) make both
   channels' failures negligible relative to \(T/P\). If not paying
   for \(q,s\), the radial exponent can instead be \(<1+\delta-a\).
2. **Encode the unrestricted (outer) endpoint after exposing the marked
   inner block**: the genuine raw labelled inner count is only
   \(M^{o(1)}n^4/P\). Here use any nonzero polynomial-height mask from
   the entire inner, including \(p,q,s\) and all its root data. The
   outside small-radical cost is now \(M^{o(1)}n^{4+\tau}/P\)
   for either low-multiplicity tag, so \(\tau<1+\delta\) suffices.
   The exceptional \(B=d^2\) costs \(M^{o(1)}n^5/P\) by the same
   free-\(x\) argument; do not put back a factor \(P\) on this side.
3. **Pay for the encoded endpoint first.** In item 2 one may
   additionally expose \(x\) (cost \(O(n)\)), allowing the mask to
   depend on this endpoint as well as the whole marked inner block.
   For each retained numerical \(A\) or \(B\), its monicity as a
   polynomial in \(h\) now gives at most six \(h\), including every
   exceptional level. The total becomes \(M^{o(1)}n^{5+\tau}/P\):
   the radial threshold is \(\tau<\delta\), not \(1+\delta\).
   With the roles of the marked and unmarked blocks reversed and no
   extra unknown \(q,s\) in this mask it is \(M^{o(1)}n^{5+\tau}\),
   requiring \(\tau<\delta-a\).

A fixed finite union of these failed sectors is still negligible, so
their properly normalized conclusions hold simultaneously in the
original mixed lower. They are separate statements about the radicals
left after **different masks**. One cannot combine their masks together
at the largest radial exponent. This argument applies to any fixed
actual signed endpoint role by symmetry (adjust its sign accordingly).

## 3. What the two channels really certify at a new prime

Away from primes dividing \(3dh\), at a prime with \(A=0\) the two
formal endpoints are genuinely \(x,h-x\); in particular \(B\) reduces to
\(9h^2(3x^2+k)(x^2+x(h-x)+(h-x)^2+k)\). Upon multiplying the second
factor by \(x-(h-x)\) it becomes \(f(x)-f(h-x)=2f(x)-d\).
Furthermore if a prime dividing \(h\) divides \(A\) or \(B\), it divides
\(d\), by the constant terms in §1. Thus
\[
       {\rm supp}\gcd(A,B)
          \subseteq {\rm supp}\big(3d(3x^2+k)(2f(x)-d)\big)
\]
when the displayed mask is nonzero. The cases \(3x^2+k=0\),
\(3x^2+4k=0\), or \(2f(x)=d\) have boundedly many \(x\) once \(d,k\)
are fixed. Fixing \(d,x\) allows \(M^{o(1)}n\) actual completions:
choose the other same-sign root and then the remaining two have fixed
cubic sum, with divisor-many possibilities by
\(f(u)+f(v)=(u+v)(u^2-uv+v^2+k)\). At sum zero the nonvanishing
\(u+v\) on the distinct-absolute-root piece leaves the positive
norm form \(u^2-uv+v^2=-k\), also divisor-many when there are solutions.
Such exceptional endpoints thus cost at most the appropriate fifth-power
budget on either side.

Use item 3 on the outer side with the whole genuine inner mask and
\(3d(3x^2+k)(3x^2+4k)(2f(x)-d)\). For any fixed \(\tau<\delta\)
the retained outer endpoint has an ordinary radical \(>n^\tau\)
on \(B\) outside this mask and **coprime to the whole \(A\)**. At each
component prime \(\ell\) we have \(J=f(x)(d-f(x))\) and the two
distinct scores \(f(x),d-f(x)\) are rational residues. Moreover
\[
 d^2-4J=N(h)(2h^3+2kh+d)^2/(9h^4)
\]
is the nonzero square \((2f(x)-d)^2\). Hence \(N(h)\) is a unit
square and both virtual endpoints \(z,w\) are actual field elements
in \(\mathbb F_\ell\). Since \(A\ne0\bmod\ell\), neither is \(x\),
and exactly one has score \(f(x)\). That gives a second distinct
root of \(f(X)-f(x)\); all three roots are rational by Vieta.
They are distinct: its discriminant is
\(-(3x^2+k)^2(3x^2+4k)\), whose factors were removed. In particular
\(-3x^2-4k\) is a unit square at **every** prime of the indicated
large ordinary radical. At a fresh \(A\) prime instead \(x\) itself
is a virtual endpoint. On a marked top endpoint the original true
\(s\) is in this latter channel; in actual notation
\(A=3v(x'-y')(x'+y)\), \(v=y'-y\). The new \(B\) channel is not
simply that already designated \(s\).

This is a statement about actual endpoint residues and a large product
of distinct primes, not all primes, not a single polynomially large
prime, and not a lifting of the extra roots into the original \(A_{\rm input}\)
as integers. It does not close the remaining coupled mean.
