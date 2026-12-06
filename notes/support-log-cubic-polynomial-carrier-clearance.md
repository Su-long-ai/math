# Global fifth-scale clearance of all fixed-degree one-pole curves on genuine cubic slices

For every fixed degree \(D\), all physical cubic octets in either of the following branches cost \(O_{D,f,\epsilon}(M^\epsilon n^5)\), **without supplying any curve, any score or any early label**:

* any selected three actual roots lie on a degree-at-most-\(D\) geometric rational curve with one point above infinity, on the surface of **their own true cubic signed triple score**;
* a selected genuine four-root shore lies on such a curve on the surface of **its own true cubic subtotal and its actual ordinary raw defect** \(a=x-y-u+v\).

The curves may vary arbitrarily across all levels and all physical records. "One point" is on the geometric normalization; several normalization points mapping to one boundary point do not count as one. This is a characteristic-zero shape cut, not a result for all rational curves, all higher-genus curves or a growing-degree characteristic-set interpolation.

## 1. Fixed degree and a nowhere-vanishing logarithmic form

We use the following elementary evaluation observation. Let \(\bar X\) be a smooth projective surface in characteristic zero, with a reduced simple normal-crossing boundary \(D_\infty\), and \(K_{\bar X}+D_\infty\cong0\). No algebraic family of polynomial maps \(\mathbb A^1\to X=\bar X\setminus D_\infty\) sweeps out the surface. This is the classical non-\(\mathbb A^1\)-uniruled property for a smooth affine surface of log Kodaira dimension zero (see [Dubouloz–Kishimoto, §1](https://www.numdam.org/articles/10.24033/bsmf.2692/)); here the proof can be given directly.

Indeed a dominant evaluation map permits restricting the parameter family to a smooth curve \(B\) so that \(\mathbb A^1\times B\to X\) is still dominant: at a smooth generic point the derivative has rank two, one direction comes from the nonconstant affine parameter, and choose a parameter-curve tangent supplying the other. Work over an algebraically closed field, or over \(\mathbf C\) for the dimension assertion. For each fixed polynomial degree stratum the family extends over the generic point of \(\{\infty\}\times B\) by homogenizing the coordinate polynomials; at least one leading coefficient is nonzero on a dense open. The pullback of the nonzero global log \(2\)-form is nonzero, with at most a simple pole along that infinity section. Locally the boundary coordinates pull back to powers of its local equation times units, and the pole parts of two logarithmic differentials are multiples of the same \(ds/s\); their wedge has no double pole, even when the images hit a boundary crossing. There are no other poles along a generic parameter fibre, because the finite affine curve stays in \(X\). Contracting by a generic base differential gives a nonzero rational \(1\)-form on \(\mathbb P^1_{\overline{\mathbf C(B)}}\) with at most one simple pole, impossible since \(H^0(\mathbb P^1,K_{\mathbb P^1}+\infty)=0\).

For a **fixed** bound \(D\), the coordinate-polynomial coefficient spaces of maps of degree at most \(D\) are finite type. Exclude the closed wholly constant maps, and if necessary stratify by maximum degree. Equations saying that every nonconstant coefficient of the required level invariants vanishes, and that the constant coefficient equals the chosen level, are polynomial equations of bounded complexity. The evaluation image is constructible. On each good fixed-level fibre it has dimension at most one by the observation, so as the base of levels varies in dimension \(b\) the full good evaluation image has dimension at most \(b+1\), and its algebraic closure has the same dimension. No claim of uniformity as \(D\to\infty\) is needed. If an irreducible rational curve has degree \(e\le D\) and exactly one normalization point above the hyperplane at infinity, its normalization map from \(\mathbb P^1\) is indeed one of these polynomial maps: pullback of \(\mathcal O(1)\) has degree \(e\), and the infinity coordinate is a scalar multiple of a section vanishing to order \(e\) at just that point. Hence on the finite chart all three or four affine coordinates are polynomials of degree at most \(e\). This includes curves with no rational parametrization over \(\mathbb Q\) after passing to the geometric closure.

## 2. True three-root score slices

Use \(f(z)=z^3+\kappa z\) on the usual physical chart. By changing signs of selected actual coordinates, any fixed signed triple can be written \(f(x)-f(y)-f(z)=S\); the signed physical palette still has at most \(2n\) elements. Its compactification is
\[
    x^3-y^3-z^3+\kappa(x-y-z)W^2=SW^3\quad\text{in }\mathbb P^3.
\]
At infinity the plane cubic \(x^3-y^3-z^3=0\) is smooth, and the projective surface is smooth there for every \(S\). Its only possible affine singularities have all three derivatives of \(f\) zero, so occur only at a fixed finite set of geometric \(S\)'s. Off these \(S\)'s the smooth cubic surface has \(K=-H\) and the infinity divisor is \(H\), exactly the log pair of §1. See [Browning–Wilsch, §5](https://link.springer.com/article/10.1007/s00029-025-01074-1) for the classical pure case; their point-count heuristics are not used.

The one-parameter level base gives an evaluation-image closure of dimension \(\le2\) in the actual three affine coordinates. Add the finitely many exceptional cubic surfaces as whole fibres, without needing their singular-curve theory. The result remains a proper algebraic subset of \(\mathbb A^3\), defined by some fixed nonzero equation \(P_{D,f}\). It is independent of the physical set, height, true score and all attached prime names. By grid Schwarz–Zippel at most \(O_{D,f}(n^2)\) true ordered triples lie there. Append the fourth genuine root (\(n\) choices), which supplies the actual exact scalar level without any extra label. There are at most \(Ln^2\) opposite genuine quartets at that level by exposing one actual chord and reading a nonzero exact companion binary score (the usual equal-root exceptions are separately paid). The result is \(Ln^5\), also after restoring already present subpower-divisor attachments. This is the true three-root slice relevant if one old slot is first fixed, not a pretend full-size quartet roster.

## 3. True four-root ordinary-defect slices

On the actual labels
\[
 a=x-y-u+v,\qquad t=f(x)-f(y)-f(u)+f(v)
\]
eliminate \(v=a-x+y+u\). Write \(v_0=-x+y+u\). The compactification in \(x,y,u,W\) is
\[
 x^3-y^3-u^3+(v_0+aW)^3+(\kappa a-t)W^3=0.       \tag{1}
\]
At \(W=0\) the boundary factors
\[
 x^3-y^3-u^3+v_0^3=3(x-y)(x-u)(y+u).
\]
These are three distinct lines forming a triangle. Away from their three vertices the plane gradient is nonzero. At the vertices \([1:1:1]\), \([1:1:-1]\), \([1:-1:1]\), the \(W\)-derivative is \(3a v_0^2\ne0\) if \(a\ne0\). Therefore the projective surface is smooth along infinity and the two local boundary branches through a vertex meet transversely (eliminate \(W\) there with its unit derivative). The three boundary components are reduced and sum to \(H\).

At a finite singular point of (1), the exact affine derivative conditions give \(x^2=y^2=u^2=v^2\) since \(f'(w)=3w^2+\kappa\). If \(a\ne0\), write these four coordinates as signs times \(w\). Then \(a=cw\) for \(c=\pm2,\pm4\), and \(t=c(w^3+\kappa w)\); hence possible bad levels are exactly among
\[
        a=0,\quad 4(t-\kappa a)=a^3,\quad 16(t-\kappa a)=a^3.
\]
Their pullbacks under the actual label map are proper bounded-degree hypersurfaces in \(\mathbb A^4\): the map \((a,t)\) is dominant, for example at fixed \(a\) the cubic term in (1) is nonconstant in \(x,y,u\). They can be included entirely at a true \(O(n^3)\) four-root cost.

On the remaining two-parameter base the compactification has \(K+D_\infty=0\), so §1 applies with base dimension two. Fixed-degree polynomial-\(\mathbb A^1\) carriers in the actual score-and-defect fibres together occupy a fixed proper algebraic subset of the four real raw slots of dimension at most three. Again no exact defect is named or separately charged. There are at most \(O_{D,f}(n^3)\) actual four-root rows there, and their actual opposite rows cost at most \(Ln^2\) each. The total is \(Ln^5\).

The result is compatible with genuine individual polynomial carriers, including the true pure-cube cusp families at \(S=2h^3\). Their bounded-degree images do not sweep each fixed smooth slice, and their union as the score varies is precisely the kind of bounded-dimensional nuisance removed here. Curves with several poles or positive genus, or high-degree interpolants with no fixed geometry, are **not cleared** by this proof. In particular a two-coordinate native collision theorem on thin fixed-root triple rosters still needs to pay its remaining geometric components or find a different argument.

[Exact regression](../experiments/check_support_polynomial_carrier_log_cubic_slices.js) checks actual nonpure level identities, the full boundary triangle and its derivatives, the finite critical-value classifier, and the real pure cusp family. Characteristic-zero volume and finite-type evaluation, not the finite regression, establish the estimate.
