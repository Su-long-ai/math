# The third chord center in a true two-anchor depth-two flower

This is a different conditional selector in the [two-real-anchor
flower branch](depth-two-hexagon-fixed-own-chord-flowers.md), not a
claim that a small center menu is forced. At fixed anchor \(x,y\)
and true square prime \(q\), fixing one actual mate and the exact
third chord **sum** is substantially stronger than fixing the
[third chord length](anchored-deep-third-length-and-sharp-fibre.md).

Let \(f(T)=T^3+kT\), \(M\asymp n^2\), \(q\asymp Q=n^{1/2+\beta}\),
\(0<\beta<1/2\), and \(q>3\). The actual positives are \(x,a,b\)
and negatives are \(y,c,d\), with six distinct roots,
\[
 d_0=f(y)-f(x)=f(a)+f(b)-f(c)-f(d).
\]
Keep the contacts \(q^2\mid a-y,\ c-x,\ b-d\), and assume \(q\nmid
f'(x)\), as in the regular branch. The estimate does not require
\(q^2\parallel b-d\). Fix \(a\) and the **exact integer**
\(S=b+d\). Put \(C=(c-x)/q^2,\ \lambda=(b-d)/q^2\).
The other roots are then recovered from \(C,\lambda\), subject to
the usual parity condition on \((S\pm q^2\lambda)/2\).

Using
\(4(f(b)-f(d))=(b-d)[3(b+d)^2+(b-d)^2+4k]\),
the exact scalar equation becomes
\[
 \Psi(C,\lambda)
 =4q^4 C^3+12x q^2 C^2+4f'(x)C-q^4\lambda^3
 -(3S^2+4k)\lambda+\frac{4(f(y)-f(a))}{q^2}=0.
 \tag{1}
\]
The constant term is integral by \(q^2\mid y-a\).
A prime in the content of (1) must divide \(q^4\), by the two
pure cubic leading coefficients. Its \(C\)-linear coefficient
is a \(q\)-unit, so (1) is primitive.

The top total-degree form is \(q^4(4C^3-\lambda^3)\), irreducible
over \(\mathbb Q\), since \(4\) is not a rational cube. Thus (1)
is irreducible over \(\mathbb Q\): any nonconstant factorization
would factor its top form. If (1) is not absolutely irreducible,
the factors are a transitive Galois orbit of three distinct
lines. Every rational point then lies on all three lines and
there are \(O(1)\) such affine points. In particular absolute
irreducibility need not be asserted for every center.
To see distinctness directly, the top form already splits into
three distinct linear factors over \(\overline{\mathbb Q}\).

In the remaining case use the [rectangular coefficient-sensitive
determinant bound](anisotropic-coefficient-sensitive-plane-curve-count.md).
Both variables have size \(O(M/q^2)=O(n^{1-2\beta})\). With equal
box weights \(t=1-2\beta\), the weighted degree is \(D=3t\).
The scaled height exponent is at least
\(4(1/2+\beta)+3t=5-2\beta\), up to a constant factor. All coefficients
have polynomial height. Thus for every \(\eta>0\) the number of
actual completions of \((x,y,q,a,S)\) is
\[
  O_{\beta,k,\eta}\!\left(M^\eta n^{\max(0,(1-10\beta)/9)}\right).
  \tag{2}
\]
Indeed \(t^2/D^2=1/9\) and \(2D-(5-2\beta)=1-10\beta\).
As usual constant box factors and nonrational exponents can be
absorbed using arbitrarily slightly enlarged rational weights.
For \(\beta\ge1/10\) the loss in (2) is subpower.

## Keeping the genuine own prime

Suppose also \(p\asymp n^\alpha,\ 0<\alpha<1-2\beta\),
\(p>3,\ p\ne q\), and \(p\mid x-y,a-d,b-c\).
At fixed \(S,a\) this gives the actual residues
\[
 d\equiv a,\quad b\equiv c\equiv S-a\pmod p,\qquad
 C\equiv (S-a-x)q^{-2},\quad
 \lambda\equiv (S-2a)q^{-2}\pmod p.
\]
Take representatives \(C_*,\lambda_*\in[0,p)\) and substitute
\(C=C_*+pU,\ \lambda=\lambda_*+pV\) in (1).
The constant is divisible by \(p\). In fact evaluate
\(b_*=(S+q^2\lambda_*)/2\), \(d_*=(S-q^2\lambda_*)/2\) and
\(c_*=x+q^2 C_*\) modulo \(p\), where 2 and \(q\) are units.
Then \(b_*\equiv c_*,d_*\equiv a,x\equiv y\), and the original
scalar expression is zero modulo \(p\).
This argument does not require that \(b_*,d_*\) already be
integers at the representatives.

The top form after substitution is \(p^3q^4(4U^3-V^3)\);
any content prime must be \(p\) or \(q\). The \(U\)-linear
coefficient is \(4p f'(x+q^2 C_*)\), a \(q\)-unit.
The only possible content is therefore \(p^\sigma\) for
\(1\le\sigma\le3\), and \(\sigma=1\) whenever
\(f'(x+q^2 C_*)\) is a \(p\)-unit. Remove this content.
The primitive top form has the same irreducibility properties,
and the new box weights are both \(t'=1-2\beta-\alpha>0\).
With \(D=3t'\), its scaled height is bounded below by
\[
 B\ge 4(1/2+\beta)+(3-\sigma)\alpha+3t'
    =5-2\beta-\sigma\alpha+O(1/\log n).
\]
This yields the uniform bound
\[
 O_{\alpha,\beta,k,\eta}\!\left(
   M^\eta n^{\max(0,(1-10\beta-(6-\sigma)\alpha)/9)}
 \right).
 \tag{3}
\]
In particular \(\sigma=3\) is always safe and regularity at the
\(p\)-row of \(c\) gives \(\sigma=1\).

## What this cuts

In the full fixed \((p,x,y)\) flower, a particular \(a\ne y\) can
determine at most one band \(q\) from \(q^2\mid a-y\).
Hence a separately supplied list of \(J\) values of the **exact**
third sum at each \((a,q)\) costs \(O(M^\eta J n^{1+\vartheta})\)
in the whole anchor fibre, where \(\vartheta\) is the exponent
in (2), or (3) when keeping the own prime. This absorbs a heavy
count \(M^{-\eta}n^{1+\epsilon}\) only with the fixed margin
\(\log_n J+\vartheta<\epsilon\). No claim is made that a near
center, a residue of the center, or a list produced after seeing
\(b,d\) has this cost. In particular no such small list is obtained
from this determinant estimate alone.
