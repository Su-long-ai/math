# Two disconnected binary cubic rulers

**Conditional payment, not an unrestricted eighth-moment estimate.**
Use the signed true-score transfer and fixed original \(R,T,Q_0\)
of the [connected degree-nine cubic note](original-connected-ninth-fibre-cubic-colours.md).
This applies at the same critical height and \(\delta>1/12\),
on a supplied class-three cut with four geometrically connected
ninth-degree heads. Assume the graph of leading scale rulers
splits the four heads into two pairs. An edge between two heads means
that on their shared binary complement the top cubic is nonzero
modulo the pure score. Hence all four pure cubic weights agree:
there is no pure difference across the two blocks. Kill their
common weight by the true score. We first assume that there is no
square-free triple in the top. The physical form is then
\[
 P_H=F_H(x,y)+G_H(u,v)+B_H(x,y;u,v)+c_H ,
 \quad
 F_{H,3}=a x y^2+b x^2y,\quad G_{H,3}=d u v^2+e u^2v,                 \tag{1}
\]
where \(B_H\) consists only of mixed quadratic terms between
blocks, and \(F_H,G_H\) contain no constant term. Both displayed
binary cubic tops are nonzero, by the connected ninth-degree
head hypothesis.

All scale and shape coefficients can be chosen rational of
polynomial height. Use bounded-size evaluation minors in the
fixed monomial space on rich true cells \(r_H/L\gg n\). Any
nonzero rational form in the kernel that did not vanish on the
supplied integral surface would give only \(O(n)\) such marks
on its proper intersection curve; the class-three cut and the
pure-cube gauge then fix the form up to scalar. This height
point is needed only for genuine divisor bounds, not for the
coefficient incidence.

## 1. Any cross quadratic gives the absent scale

Normalize a right-normalized head by a fixed nonzero \(G_3\)
coefficient and a left-normalized head by a fixed nonzero
\(F_3\) coefficient. If a mixed quadratic coefficient \(b_{ij}\)
is nonzero across the blocks, take any head in the left block
other than \(i\), and any head in the right block other than
\(j\). Both see the coefficient \(b_{ij}\) unchanged; there
is no cubic triple drift. They read \(b_{ij}/G_*\) and
\(b_{ij}/F_*\) respectively. Two single-valued constant palettes
therefore recover \(F_*/G_*\) from at most \(LJ^2\) values.
This scale does not have to be observable at the final two
heads directly.

Choose a directed nonzero repeated coefficient \(a=[xy^2]\)
after naming its \(x\) as target. Any right-block head reads
\(a/F_*,[y^2]P_2/F_*\) unchanged; one more constant palette
suffices. At target \(x\) the true specialized coefficient of
\(y^2\) reads \(([y^2]P_2+a x)/G_*\). The above colours
thus determine its actual \(x\) from at most \(LJ^3\) choices,
contrary to \(s\gg LJ^3\) in the ninth-fibre transfer.
Only the common original dyad \(R\) is used in these restrictions.

## 2. Opposite binary profiles when the lower part is separated

Take \(B_H=0\). A right head sees the whole nonconstant binary
\(F_H/F_*\) unchanged; a left head sees \(G_H/G_*\).
Single-valued palettes select at most \(LJ^2\) profile pairs.
Write a fixed pair of profiles as \(F,G\), and put
\(P_H=\lambda_H F+G+c_H\) in the right scale, with
\(\lambda_H\ne0\). At a head inside \(F\), the ratio of any two
of its specialized nonconstant surviving binary coefficients is
independent of the unknown \(\lambda_H\). If this ratio is
nonconstant as a function of the actual head, it recovers the
head with at most two choices. At any zeros of the denominator
there are also at most two possible heads, unless the denominator
is identically zero (in which case it was not chosen).
Thus any available nonconstant ratio pays that stock using
the same \(LJ^2\) profile palette and the linear recovery rule.

If both repeated terms of \(F\) are present, use the linear
coefficient (quadratic in the anchor) and the quadratic
coefficient (linear in the anchor) at either head.
If only the term \(a x y^2\), \(a\ne0\), is present, write
\[
 F=a x y^2+A x^2+Bxy+C y^2+D x+E y.
\]
The ratio at \(x\) is nonconstant unless \(aE=BC\). At \(y\),
if \(A\ne0\), the linear coefficient in \(x\) varies
quadratically against the fixed nonzero \(x^2\) coefficient.
The same analysis applies to \(G\). It remains to deal with
both one-repeat profiles with \(A=0,\ aE=BC\).
Completing squares in the quadratic variables then gives
\(F\) and \(G\) up to constants and nonzero scaling as
\[
                 X(Y^2+\mu),\qquad U(V^2+\nu),                         \tag{2}
\]
where \(X,Y,U,V\) are the four actual raw coordinates shifted
by known rationals of polynomial height. The constants
absorbed into \(c_H\) are fixed by the profile pair and scale;
this is the actual coefficient \(c_H\) after rewriting (2).

At head \(x\) in the linear factor, the true \(Y^2\)
coefficient is \(Z=\lambda_H X\), and the constant coefficient
is \(\mu Z+c_H\) after using shifted profiles on the remaining
three slots. Thus \(c_H\) is an invariant readable from the
specialized coefficients with the profile pair guessed.
The list-colour rule of the ninth-fibre transfer leaves at most
\(LJ^5\) values, with one actual coefficient \(Z\) drifting
affinely. At \(u\) use the left normalization to obtain
\(c_H/\lambda_H\) by the same argument without changing the
original weight scale. If \(c_H\ne0\), these two invariants
determine \(\lambda_H\), hence the first head from \(Z\).
The union of guesses has size at most \(LJ^{12}\), including
the independent profile choices. This count is safe for
**linear** recovery: writing \(T=n^{5+\delta_T}\) and
\(R=n^{1+\delta_T+w+o(1)}\), \(w\ge-o(1)\), gives
\[
 s\ge n^{1-w-o(1)},\qquad
    J^{12}/s\le L\bigl(n^{-\delta_T}+
                n^{12(2/9-2\delta_T)-1-11w}\bigr)=n^{-c}.
\]
No four-edge bound at the twelfth power is required.

## 3. Zero constant: true multiplicative energy

For a fixed exceptional profile pair (2), discard the finitely
many possible zero factors. Fixing any such raw root costs
only \(Ln\) actual marks at each true \(H\) by the ternary
divisor cap. The surviving owner satisfies an arbitrary
per-level quotient assignment
\[
           -\,U(V^2+\nu)/(X(Y^2+\mu))=\lambda_H .
\]
Each of the four factors is a bounded-height rational
polynomial of degree one or two in a single true root.
Clear their fixed denominators. In an equality of such
quotients for two actual owners, cross multiply to get a
nonzero integer product of four factors on each side.
Fix the four variables on one side of the product. Its value
is a nonzero integer of magnitude \(M^{O(1)}\); the divisor
bound leaves \(L\) ordered factorizations into the four other
factors, including their signs. Each such factor has at most
two raw roots. The total quotient collision count is therefore
\(\ll Ln^4\), even after omitting the score equality.

If \(e(H,\lambda)\) counts the actual owners at true score
\(H\) and quotient \(\lambda\), this proves
\(\sum_{H,\lambda}e(H,\lambda)^2\ll Ln^4\).
Keeping the original \(r_H\), Cauchy gives
\[
       \sum_H r_H e(H,\lambda_H)\ll L n^2\sqrt T
\]
for any assignment of one true quotient per score. The
\(LJ^2\) profile palettes still make the ratio of this bound
to \(T\) a fixed power small. Indeed
\(J^2\ll L(1+n^{4/9-4\delta_T})\) and
\(n^2/\sqrt T=n^{-1/2-\delta_T/2}\). This pays the zero-constant
exception without any menu for \(\lambda_H\).

## 4. Nonzero square-free triples calibrate a coefficient drift

Now add the four possible leading triple coefficients
\[
 \alpha_x yuv+\alpha_y xuv+\alpha_u xyv+\alpha_v xyu
\]
to (1). Both binary tops are still nonzero, and cross-block
repeated terms and all pure differences still vanish, by the
same disconnected ruler assumption. Put \(\lambda=F_*/G_*\).
At head \(x\), normalize by \(G_*\) and retain only the six
quadratic coefficient entries of the specialized ternary cut.
These trace a genuine affine line when any displayed drift is
nonzero. In that line the three drift entries on \(uv,y^2,yu\)
are respectively
\[
       \alpha_y/G_*,\qquad
       \lambda(A_{xy}/F_*),\qquad
       \lambda(\alpha_v/F_*),
\]
and \(yv\) has drift \(\lambda(\alpha_u/F_*)\).
Any of the quoted normalized coefficients without \(\lambda\)
is a single-valued static leading coefficient at an appropriate
other head: \(\alpha_y/G_*\) at head \(y\), a binary coefficient
of \(F\) at a right head, and \(\alpha_v/F_*\) at head \(v\).
Thus when the first drift and one scaled drift are nonzero,
two static palettes followed by one application of the
[coefficient-line palette](original-multiaffine-ninth-fibre-line-lift.md#3-a-small-palette-of-heavy-physical-lines)
fix \(\lambda\) with at most \(LJ^2J_1\) choices via the ratio
of the line direction coordinates. That application does not
require the *whole* coefficient vector to be affine; the
quadratic-coordinate subvector being affine and determined by
the selected ternary curve is sufficient.

One more static palette, at any right head, gives
\(([y^2]P_2/F_*, A_{xy}/F_*)\), or the pair for the other
orientation in \(F\) if \(A_{xy}=0\). Both are unchanged there:
there is no squared cross-block top term affecting this raw
diagonal. The target left head's known \(y^2\) coefficient after
normalization is \(\lambda([y^2]P_2/F_*+(A_{xy}/F_*)x)\).
With nonzero chosen repeated coefficient this recovers the
head with at most \(LJ^3J_1\) choices.

For the exponent check, up to subpower factors
\(J=1+n^{2/9-2\delta_T-w}\) and
\(J_1=1+n^{13/18-2\delta_T-3w/2}\), with
\(s\ge n^{1-w-o(1)}\), \(s\ge n^{\delta_T-o(1)}\) on the
same original dyad. When both powers are present the exponent
of \(J^3J_1/s\) is at most
\(7/18-8\delta_T-7w/2<0\); the term with only the \(J_1\)
power and the term with only the \(J\) powers are smaller than
one by the same comparisons. The floored constant term uses
the bound \(s\ge n^{\delta_T-o(1)}\). So linear recovery gives
the contradiction.

The calibration succeeds if there is a nonzero triple
coefficient on each block. If the nonzero \(\alpha\)'s are only
on the left, two such \(\alpha\)'s also suffice, by choosing
the nonzero repeated orientation of \(F\) and the corresponding
focus. If exactly one is nonzero, name it \(\alpha_y\).
The calibration still succeeds unless \(A_{xy}=0\), in which
case \(F_3=b x^2y\) with \(b\ne0\). This is the only
exception, up to swapping blocks.

For that exception take focus \(x\), helper \(y\), shared
right-pair quadratic coefficient \(Z=[uv]\) and linear
coefficient \(L=[u]\), normalized by the common \(G_*\).
Write their focus readouts as
\[
         Z=Z_0+a x,\qquad L=L_0+\beta_0 x,\qquad
               a=\alpha_y/G_*\ne0 .
\]
There is no \(x^2u\) term. At helper \(y\), the constants
\(a,Z_0,\beta_0\) are read unchanged: there are no \(yuv\)
or \(xyu\) triples. The genuine reading
\[
       L-\frac{Z^2}{2a}
        =\left(L_0-\frac{Z_0^2}{2a}\right)
           +(\beta_0-Z_0)x-\frac{a}{2}x^2
\]
has nonzero quadratic coefficient and gives the fixed-shape
four-edge contradiction with a single constant palette.
This closes the two-component \(2+2\) case.

**Scope and validation.** This proves the \(2+2\) leading ruler
case, allowing arbitrary distinct triples and lower terms.
It does not claim other disconnected ruler graphs,
disconnected ninth fibres, or the supply of a cut.
No code or finite run is used.
