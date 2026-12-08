# Nonpure one-place degree nine: the cubic \(r\) branch has only finitely many actual levels

**Main scalar theorem OPEN.** This closes one of the two next one-place genus-zero fixed-head chart shapes after the [degree-six payment](https://github.com/Su-long-ai/math/blob/f94a727d3414a318abc68d4def31203b468eca69/notes/support-nonpure-degree-six-head-rational-carriers-paid.md). There is an **absolute finite** set of possible \(\ell^2/\kappa^3\) in the ninth-degree branch with \(\deg r=3\). In particular it is paid uniformly in the original primitive affine depression coefficient, not just for fixed nonpure \(\kappa\). It does not handle \(\deg r=6\) at the same raw degree, arbitrary positive-genus carriers, or give a positive supplier for a curve.

Use the genuine fixed-head cylindrical cut and the notation \(\ell=C-f(h_0)\) after choosing the actual fixed head \(h_0\) and its prescribed physical signs. On nonpure \(f(x)=x^3+\kappa x\), the remaining three actual affine signed roots \(J,K,Z\) obey
\[
 f(J)+f(K)+f(Z)=\ell,\qquad
 4f(Z)+3rW^2+r^3+4\kappa r=4\ell,\qquad r=J+K,\quad W=J-K.
\]
Work on the retained [rational Picard rank-one cut](https://github.com/Su-long-ai/math/blob/376a2c95377ee4826010bac72b0a6201650e8b4b/notes/support-nonpure-fixed-head-picard-jumps-paid.md#4-exact-one-place-section-consequence-and-remaining-branch), and invoke the previously paid exceptional heads and reducible \(f-\ell\) sectors only as in those earlier lemmas. The one-place normalization has exactly one rational infinity point, at the true Fermat flex. At raw degree nine the section is \(r^3\) plus lower total degree. If \(\deg r=3\), then \((\deg r,\deg W,\deg Z)=(3,9,7)\) by the cubic balance. Distinct leading degrees \(18,16,14,12,10\) force the coefficients of \(W^2,WZ,Z^2,rW,rZ\) to vanish successively in the section. The \(r^3\) term can then only cancel against \(W\). Hence
\[
                      W=T(r)+\eta Z,\quad \deg T=3.
\]
This conclusion uses that the polynomial normalization covers the actual curve, not a degree-multiplied parametrization of its image.

## 1. Cubic field and normalization

Translate the curve parameter, then divide all raw roots by the leading coefficient of \(r\), to get \(r=t^3+pt+q\), with the expected square and cube rescalings of \(\kappa,\ell\). Here \(p,q\) are coefficients, **not physical tested primes**. Since \([\,\overline{\mathbb Q}(t):\overline{\mathbb Q}(r)\,]=3\) and the \(Z\)-degree 7 is not divisible by 3, \(Z\) is a primitive element over \(r\). Indeed a polynomial \(Z(t)\) belonging to the smaller rational field is a polynomial in \(r\), by its only pole. The displayed equation becomes the monic \(Z\)-cubic
\[
 Z^3+\tfrac34 r\eta^2 Z^2
      +(\tfrac32 r\eta T(r)+\kappa)Z
      +[3rT(r)^2+r^3+4\kappa r-4\ell]/4=0.                        \tag{1}
\]
The trace forces \(X=Z+\eta^2r/4\) to be trace zero. The ordinary monic cubic basis over \(r\) gives
\[
 X=(Ar^2+Br+C_0)t+(Dr+E)(t^2+2p/3),\qquad
 T=Ur^3+Vr^2+Wr+Z_0 ,
\]
where the degree bounds follow from the three distinct residue classes of \(t\)-degrees mod 3. The leading balance is \(4A^3+3U^2=0\), with \(AU\ne0\). Over \(\overline{\mathbb Q}\) make \(t=c t'\) and divide all affine roots by \(c^3\); thus \(A'=c^4A,\ U'=c^6U\). Choose \(c^4=-3/A\) and, if needed, replace \(c\) by \(ic\) to arrange
\[
                              A=-3,\qquad U=6.
\]
Both this finite algebraic normalization and the preceding one preserve \(\ell^2/\kappa^3\). We seek a finite set of shapes **over the algebraic closure**, so this normalization makes no rational extraction assumption on the original chart.

Compare (1) to the literal polynomial
\[
       \operatorname{Res}_t(t^3+pt+q-r,\ Z-X+\eta^2r/4).
\]
It is the same monic cubic for any actual chart. Denote the coefficients of their difference on \(Z\,r^i\) by \(T_i\) and on \(r^i\) by \(N_i\). All calculations needed below are reproduced by the [exact SymPy certificate](https://github.com/Su-long-ai/math/blob/40e77364575d8995798d9b8a66c4c4e6c4681263/experiments/check_support_degree_nine_r3_shape_finite.py).

## 2. Exceptional pivots

The top equations read
\[
 D=\eta-p,\qquad V=-3(B+q),\qquad E=(B-3q)(2p-\eta)/6.
\]

If \(\eta=0\), the trace equations give \(p\ne0\) (otherwise \(\kappa=0\)), \(B=6q,\ C_0=-3(q^2+p^3/27),\ \kappa=p^7/81\). Solve two further leading equations for \(W,Z_0\). The remaining \(N_2,N_3,N_1\) give
\[
 \begin{split}
 q(4p^3+27q^2)(4p^3+153q^2)&=0,\\
 112p^6+4536p^3q^2+25515q^4-432&=0,\\
 1792p^9-2304p^7+99792p^6q^2+2245320p^3q^4+11160261q^6&=0.
 \end{split}
\]
For \(q=0\) the last two imply \(p^6=27/7\) and \(p^2=9/7\); their cubes are incompatible. For \(4p^3=-27q^2\) the second equation reduces to \(-432=0\). For \(4p^3=-153q^2\) and \(q\ne0\), they imply \(q^4=4/147\) and \(p=-9947q^2/1156\), whose cube is inconsistent with the prescribed \(p^3\). This excludes the entire \(\eta=0\) branch over characteristic zero.

If \(\eta=2p\ne0\), compare \(N_5\) and \(3T_2/p\) to get \(-3(B-3q)^2/4=0\), hence \(B=3q\). Solving trace equations then gives \(W=-3C_0+8p^3/9+6q^2,\ Z_0=3C_0 q\). Equations \(N_3,N_2,N_0\) give \(9C_0^2=1,\ C_0^2q=0,\ C_0^3q+\ell=0\). Thus \(\ell=0\), a single already harmless level, not a generic-pivot argument at a forbidden denominator.

## 3. Generic pivot and absolute finiteness

Now \(\eta(2p-\eta)\ne0\). The equations \(T_2,N_5\) solve \(C_0,W\), \(N_4\) solves \(Z_0\), and \(T_0,N_0\) solve \(\kappa,\ell\). Use only the remaining \(T_1,N_3,N_2,N_1\). In \(q\ne0\) put \(P=p/\eta,\ u=B/q,\ R=q^2/\eta^3\ne0\), and strip the nonzero denominators and common powers of \(q,\eta\). The \(T_1\) equation is \(a(P,u)+b(P,u)R=0\) with
\[
\begin{split}
a&=(2P-1)^2(2P+1)(8P^2u-48P^2-2Pu+6P+u+3),\\
b&=12(u-3)^2(Pu-9P+3).
\end{split}
\]
The \(N_2\) equation is a polynomial in \(P,u,R\) alone. The \(N_3\) equation has form \(\eta^6 A_3-1728(2P-1)^2=0\); in particular \(A_3\ne0\). The \(N_1\) equation has form \(\eta^2 A_1+B_1=0\). Thus their necessary consistency equation in \(P,u,R\), **even when \(A_1=B_1=0\)**, is
\[
                      A_3 B_1^3+1728(2P-1)^2 A_1^3=0.         \tag{2}
\]
If \(b=0\), simultaneous \(a=0\) yields exactly \(P=-1/2,\ u=3\) or \(u=15\) on the open \(P\ne1/2\). At \(u=3\), \(A_3=0\) contradicts \(N_3\). At \(u=15\), \(N_2\) is \(-55296R(1161R-23)=0\), so \(R\) is fixed. Here \(N_3\) then fixes at most six nonzero \(\eta\). Once \(R,\eta,P,u\) are fixed, there are at most two \(q\)'s and the other solved coefficients are finite.

If \(b\ne0\), put \(R=-a/b\). The \(N_2\) numerator factors as powers of \(2P-1,\ 2P+1,\ 4P^2u-24P^2+3\), times a polynomial \(F(P,u)\) of degrees \(5,4\), respectively. The first three factors all force \(A_3=0\) after the same substitution, as verified in the certificate, and are therefore removed. The four \(u\)-coefficients together with the constant coefficient of \(F\) have gcd 1 in \(\mathbb Q[P]\); there is no vertical component or fibre where all its coefficients vanish. At \(P=2\) its \(u\)-degree remains four and
\[
        F(2,u)=1907u^4-76506u^3+800712u^2-1428246u-6259275 .
\]
This polynomial is coprime to both \(b(2,u)\) and the actual numerator of (2) after the same substitution. Thus \(F(P,u)\) and the numerator of (2) have no common curve: a shared nonvertical algebraic factor must retain positive \(u\)-degree at \(P=2\), because the leading coefficient of \(F\) stays nonzero there. Clearing the denominator \(b\) only introduces factors already coprime to \(F(2,u)\). A shared vertical factor is excluded by coefficient content. The intersection is finite by Bézout. Finally \(N_3\) fixes \(\eta^6\) in all these surviving bins, including those where the lower consistency equation was vacuous.

When \(q=0\), either \(B=0\), which gives \(\ell=0\) in \(N_0\), or one uses \(R=B^2/\eta^3\ne0\) and \(P=p/\eta\). The \(T_1\) coefficients in \(R\) are now \((2P-1)^2(2P+1)(8P^2-2P+1)\) and \(12P\). Thus \(P=0\) is impossible; \(P=-1/2\) forces \(R=0\), also impossible. Substitution of this \(R\) in \(N_2\) leaves, after the excluded factors,
\[
                96P^5-208P^4+280P^3-32P^2+24P+3=0.
\]
Again \(N_3\) has the same nonzero constant after division by \(\eta^2\), so it fixes \(\eta^6\). These are finite shapes. The normalized \(\ell=0\) cases contribute a single invariant value. The invariant \(\ell^2/\kappa^3\) therefore lies in one **fixed finite palette** for all actual one-place \(D9,\deg r=3\) charts.

## 4. Real count and limits

For any original fixed nonzero \(\kappa\), the finite palette fixes a bounded list of actual \(\ell\)'s, even if \(\kappa\) varies across scalar problems. Choose the actual head and one of these levels, then choose any one of the three remaining signed raw roots; their other two must meet one genuine exact binary sum/difference and have at most \(L\) choices unless that score is zero. The exceptional zero score allows at most three chosen third roots, each leaving \(O(n)\) actual two-root opposite values by the degree-three equation. Thus altogether \(Ln^2\) original source quartets can use this branch. Each has \(Ln^2\) starts and true completions on the opposite side of its determined original exact level (in the real nonzero binary sector). This gives an absolute \(Ln^4\) bound before naming primes. On the old actual diffused banks the usual assigned-superlinear-prime name multiplicity is bounded by the true nonzero lag height. No source changes, reflections, speculative prime supply or averaging of curves of varying height enters this exact price.

The remaining \(D9,\deg r=6\) branch has degrees \((6,9,8)\) and a leading \(W^2\) term that can cancel \(r^3\). Its genuinely different trace/norm equations are not treated by the cubic pivot above. Nor have we proved all real excess must lie in a supplied bounded-degree raw one-place rational chart. The main scalar fifth-power estimate and true signed above-self transfer stay open.
