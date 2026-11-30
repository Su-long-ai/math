# Adaptive algebraic cuts on actual gap–cofactor labels

Let \(A\subset[1,M]\cap\mathbb Z\), \(|A|=n\), and let \(P\) be a fixed integral cubic. Use the integral affine depression from [the actual cofactor bank note](cofactor-score-psd-and-signed-banks.md), so an actual oriented pair has labels
\[
 h=X-Y,\quad Q=X^2+XY+Y^2+k,\quad V=hQ.
\]
The actual transformed coordinates \(X,Y\) range over a fixed affine image of \(A\). They have height \(O_P(M)\). Expose two complete pairs of an exact eight-root scalar collision. Orient the last two pairs so that the remaining equation is
\[
                         hQ+uD=S.                         \tag{1}
\]
Here \((h,Q)\) and \((u,D)\) are the true labels of those pairs, and \(S\) is determined by the exposed four actual roots. Zero individual scores and \(S=0\) have the usual absolute \(O_{P,\eta}(M^\eta n^5)\) cost: for a zero score use the binary score divisor bound and the trivial sixth moment bound, and for \(S=0\) both groups of two scores cancel in exact pairs. Below \(uD,hQ,S\) are all nonzero.

## 1. A general three-label cut with a computable boundary test

For each exposure supply a list of at most \(J\) nonzero polynomials \(F(H,Q,Z)\in\mathbb Z[H,Q,Z]\), of bounded degree and polynomial coefficient height, independently of the last four roots. The following is an **absolute** target-scale cut:
\[
                    F(h,Q,D)=0,\qquad
             O_{P,d,\eta}\bigl(M^\eta(1+J)n^5\bigr),
\tag{2}
\]
provided each \(F\) passes this explicit test: remove the highest power of \(Z\) dividing \(F\), write \(G(H,Q)=F(H,Q,0)\), and require
\[
                      G(H,S/H)\ne0\quad
                      \text{in }\mathbb Q[H,H^{-1}].       \tag{3}
\]
Constants also depend on the polynomial-height exponent. Thus one may prescribe a general curved surface in the *true* \((h,Q,D)\) labels, including nonlinear interactions between the first actual gap and the two cofactors. There is no assertion that generic collisions belong to such a surface.

For proof, fix the exposed four roots, a candidate \(F\), and the actual first endpoint \(X\) of the third pair. Put
\[
 Q_X(H)=3X^2-3XH+H^2+k,\quad
 W_X(H)=H Q_X(H)-S,\quad U_X(H)=G(H,Q_X(H)).
\]
The integer \(D\) divides both \(W_X(h)\) by (1) and \(U_X(h)\) by the polynomial mark. In particular it divides \(R(X)=\operatorname{Res}_H(W_X,U_X)\). This resultant is a nonzero polynomial in \(X\). Indeed a common complex root \(H\) of the two specialized equations necessarily has \(H\ne0\) and belongs to the finite zero set of the nonzero Laurent polynomial in (3). For each such \(H\), \(Q_X(H)=S/H\) is a genuine quadratic in \(X\). There are therefore only boundedly many possible exceptional complex \(X\). Equivalently take the resultant as the norm of \(U_X\) in the monic cubic quotient by \(W_X\), so dropping degree in \(U_X\) at a specialization adds no spurious zeros.

Outside these exceptional actual \(X\), the integer \(R(X)\ne0\) has polynomial height. There are divisor-many \(D\), and each fixes the fourth pair up to divisor-many possibilities through the positive definite norm
\[
                       4(D-k)=(2X_4+Y_4)^2+3Y_4^2 .
\]
A zero norm permits only one pair, and a negative norm none. For every such pair (1) fixes the third binary nonzero score, with divisor-many lifts (or just boundedly many given \(X\)). At an exceptional actual \(X\) use at most \(n\) choices of the other actual endpoint, and then the same binary difference estimate for pair four. The cost for the list on this *one exposure* is \(O_{P,d,\eta}(M^\eta Jn)\). This proves (2) without applying any unweighted surface-point estimate.

Condition (3) is exact for this divisor reduction: if it fails, \(HQ-S\mid G\) over \(\mathbb Q\), and the resultant is identically zero. It does **not** say the original count fails. For example the mark \(F=S-HQ-ZH\) is in that excluded class, but on (1) with \(Z=D\ne0\) this is just \(h=u\), which has a separate [length-curve proof](algebraic-length-hypersurface-cuts.md). Clearing rational coefficients before applying the proof is harmless. More generally a real polynomial can be used only if a suitable rational replacement still passes (3); arbitrary rationalization of some zero set need not preserve that boundary condition.

### Immediate consequences without a special-shape hypothesis in the cofactor variable

* Any nonzero polynomial curve \(F(Q,D)=0\) in the two *actual cofactors* is admissible after removing the highest fourth-cofactor monomial factor: its nonzero constant part in \(D\) is nonzero at \(Q=S/H\). This handles arbitrary degree (fixed in advance) in both cofactor labels, including their difference, ratios, nonlinear algebraic selectors, and the selected curve varying with the four exposed roots.
* The same holds for any bounded-degree relation \(F(L(h,Q),D)=0\), where \(L(H,Q)\) restricts to a **nonconstant** Laurent polynomial \(L(H,S/H)\). In particular a genuine cofactor shear \(aQ+bV\), \(a\ne0\), is allowed in the first slot and the exact cofactor in the second. After removing a \(D\)-factor from \(F\) in the two indicated arguments, a nonzero polynomial in nonconstant \(L(H,S/H)\) cannot vanish identically.
* If the tested fourth label is the exact gap \(u\), the divisor step also yields divisor-many \(u\) when (3) holds, but a fixed gap may still have \(n\) actual fourth pairs. Thus this proof does **not** permit freely replacing the fourth cofactor by the fourth gap in (2). One sufficient extra condition is that for each supplied \(F\) there be only boundedly many anchors \(X\) for which \(F(H,Q_X(H),z)\) vanishes identically in \(H\) at a nonzero specialization \(z\), apart from specializations where \(F(H,Q,z)\equiv0\) already. The nonexceptional \(X,z\) give boundedly many \(h\); the latter globally zero specializations form a bounded list of fixed gaps and cost \(O(M^\eta n)\) per exposure by choosing the fourth pair first. This extra condition cannot be silently assumed: \(F(H,Q,Z)=Q-H^2+3ZH-3Z^2-k\) gives an identically zero specialization at \(z=X\) for every \(X\).

## 2. Two stronger cuts with only a fourth-scale cost

The following two independent markings cost \(O_{P,d,\eta}(M^\eta n^4)\) if one mark of the indicated kind is provided per four-root exposure on the branch \(S\ne0\), or \(O_{P,d,\eta}(J M^\eta n^4)\) for a list of \(J\).

1. A nonzero *homogeneous* cofactor relation \(G(Q,D)=0\). Since \(D\ne0\), the rational quotient \(Q/D\) runs over finitely many roots of \(G(t,1)\). For one reduced fraction \(a/b\) write \(Q=ag,D=bg\). By (1), \(g\mid S\). Thus both true cofactor values are fixed up to divisor-many choices; each of the two definite norm rows is divisor-sized.
2. Supply two integers \(v,s\) and require \(Q-D=v,\ h+u=s\) exactly. If \(s\ne0\), (1) gives \(sQ=S+sv-hv\). With \(L=X+Y\) the equation \(4(Q-k)=h^2+3L^2\) yields the definite norm
\[
     (s h+2v)^2+3(s L)^2
             =4v^2+4s\,[S+s(v-k)].
\]
Its height is polynomial on any attainable tag, and the zero norm is harmless. This fixes \(h,L\), and then \(u,D\) and their bounded number of lifts. If \(s=0\), (1) gives \(S=hv\), hence \(v\ne0\) and \(h=-u=S/v\) is fixed. The difference of the two norm rows then gives \(3(L^2-L_4^2)=4v\); a nonzero difference of squares has divisor-many representations. Neither correction uses a pointwise bound on an unspecified cubic defect fibre.

The distinction between fourth-scale and fifth-scale counting is not cosmetic: a genuinely inhomogeneous cofactor curve need not force a short list of numerical ratios, nor does the reflection transform force a short list of the **joint** tags \((v,s)\). The unrestricted eighth moment remains open. A successor is to retain the true cofactor and gap-sum jointly in a nonzero-mode average, so that the stricter marking above can actually be invoked rather than merely supplied.
