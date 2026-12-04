# True middle-curve homothety: switch residues and comparable leaf removal

**Status:** proves that the candidate-rooted normalized affine homothety can persist only on paired finite-head **alias** boundary branches. It does not prove that these alias/alias covers are absent or have small graph population. Main scalar eighth remains **OPEN**.

Use [the original all-prime two-reference theorem](https://github.com/Su-long-ai/math/blob/4b2d4a7b012c1b126b2217c822dd206d030f794a/notes/b09-all-prime-irreducible-residue-curve.md) and [the candidate-rooted tangent pencil](support-b09-persistent-middle-curve-tangent-pencil.md), where the notation, absolute jet ranks, candidate-rooted wedge ledger, and matched/matched exclusion are given. No partly revealed auxiliary integer fibre is treated as a finite algebraic cover. The finite covers below concern the **one-reference modular variety on the shared physical middle chord**, before restricting to the true roster of words. The bank is globally root- and score-injective, \(p\asymp n\), and \(p\) is sufficiently large relative to all degree constants. Native increments may coincide or equal zero even though the original exact increments and the exact proper partial sums are nonzero. No sign-injective bank is assumed.

Write \(C_i=(X_i,Y_i)\) for the actual candidate outer leaf, \(M=(Z,Y_M)\) for its actual middle, \(S_i=(u_i,v_i)\) for the neighboring reference, \(B=(z,W)\) for its common middle, and \(T_i=d(M)-d(C_i)\) for their native increment (as an integer the same labeled increment is nonzero). Denote \(j_i=X_i-Y_i\), \(w_i=\varphi(C_i,M)\). The common one-reference geometry satisfies
\[
d(S_i)=d(B)-T_i,\qquad
w_i\varphi(S_i,B)=\varphi(C_i,S_i)\varphi(M,B).
\]
The leaf derivative \(A_i\), middle derivative \(B_i\), and normalized coordinates are those in [the tangent note](support-b09-persistent-middle-curve-tangent-pencil.md#1-one-cell-curves-and-their-candidate-rooted-derivatives), not redefined operators.

## 1. Charge special candidate endpoints before examining the cover

In addition to the standard live conditions and the already paid gates in the tangent note, exclude:

- fixed middle \(Z\) for which \(Q(z,Z)\) has a repeated root, or for which a root \(\zeta\) of \(Q(z,Z)\) satisfies \(3\zeta^2+5\kappa=0\);
- any leaf with \(T_{C_i}(X_i+Y_i)=f'(X_i)+f'(Y_i)=0\);
- any leaf with \(Y_i=-\zeta\) for a root \(\zeta\) of \(Q(z,Z)\).

The first group is a bounded raw-root menu (also \(f(\zeta)=f(Z)\)), the second one proper own-leaf curve. These cost \(O(nL)\) actual candidate chains. For the third group, fix the actual \(Z\), hence finitely many permitted \(Y_i\) residues and actual lifts. With these two roots fixed, the complementary signed score sum \(f(X_i)+f(Y_M)\) is known exactly by the physical word. If that sum is nonzero, the actual two-root sum is divisor-thin, using \(f(U)+f(V)=(U+V)Q(U,-V)\). If it is zero, the known sum \(f(Z)+f(Y_i)\) itself equals the fixed **nonzero exact** increment, so these two chosen roots are divisor-thin across the whole bank; choose one of the opposite roots in \(O(n)\) ways. Thus this gate is \(O(nL)\) even when \(T_i=0\) only in the measuring field or actual signed score aliases are allowed.

## 2. Two finite-tail or high-diagonal leaves: compare an irreducible switch residue

Take the generic tail pole \(W\to\infty\), \(z\) finite. For either a finite-tail or a high-diagonal reference leaf, the normalized first coordinate on this boundary has the same form
\[
\frac{\beta_i q+\pi h}{a_i q+\alpha_i},
\qquad q=Q(z,Z),\quad h=z+2Z,\quad \pi=f'(Y_M)\ne0,\quad \alpha_i\ne0.
\]
For the high-diagonal branch the last condition uses the previously paid zero-center gate. If the two complete jet maps are related by \(R=\lambda L+b\), apply \(z\mapsto -Z-z\), which fixes \(q\), and subtract. Since \(h(z)-h(-Z-z)\ne0\), the denominators must be proportional with ratio \(1/\lambda\). Comparing the remaining \(\beta_i q\) terms forces the tangent translation component to vanish, because \(\alpha_i\ne0\), and the two \(\beta_i\) to agree. Thus the two middle tangent inputs \(B_i\) agree on the whole cover, and the actual leaf tangent denominators satisfy \(A_+=A_-/\lambda\), not only at the boundary. This argument permits degenerate boundary conics.

Fix either simple root \(\zeta\) of \(Q(z,Z)\). On the finite-tail branch the leading reference leaf has \(u\sim \lambda_i W,\ \lambda_i^3=-1,\ v\to Y_i\) as \(z\to\zeta\). The branch can be specialized on the original cover, not just compared via unrelated limits. Write \(t=W^{-1}\), \(u=\xi/t\), and use the score equation scaled by \(t^3\), whose derivative in \(\xi\) is \(3\lambda_i^2\ne0\). The principal equation becomes
\[
w_i(t^3\varphi(S_i,B))(t^2N_i)
=(t^2\Delta_i)(t^3 R_i)\varphi(M,B),
\]
where \(N_i,\Delta_i,R_i\) are the switch, determinant and head factors of \(\varphi(C_i,S_i)\). At \((z,t)=(\zeta,0)\) the first phase factor on the left is a unit and \(t^2N_i\) has a simple zero in \(v\) with derivative \(-\lambda_i^2\). The possible exceptional \(\lambda_i=-1,Y_i=-\zeta\) was removed above. These two independent implicit equations give the same formal branch in the two parameters \((z-\zeta,t)\) as the generic tail-pole branch. The factors on the right except the last are units. At \(z=\zeta\), \(\varphi(M,B)=0\) exactly, so \(N_i=0\).

For high diagonal use \(r=W^{-1/2},u=r^{-3}U,v=u-g_0+\cdots\) instead. At \(z=\zeta,r=0\) the normalized equations give
\(3g_0 U^2=-1,\ g_0=-2j_i\). The scaled pair phase is \(3/2\) in units of \(u^3\), the scaled switch \(N_i/u^2\) is \(-g_0-2j_i\), and their leading derivative equations in \(g_0,U\) are independent. The same formal specialization \(N_i=0\) follows.

The derivative \(A_i\) has at most a simple pole along \(z=\zeta\), with residue
\[
{\mathcal R}_i
=-\frac{(T_{C_i}N_i)\, w_i\,\varphi(S_i,(\zeta,W))}
        {\Delta_i R_i\,\partial_z\varphi(M,(\zeta,W))}.
\]
This follows from the preceding scaled equation, whose relevant other factors are nonzero on the formal branch. We will see that the residue is nonzero. It lives on the switch curve \(N_i=0\) with \(f(W)=f(\zeta)-T_i-d(u,v)\). The two degree-two maps
\(\Psi_s(U)=U+2s+f'(s)/(U-s)\) for \(s=X_i,Y_i\) have distinct branch pairs (their means \(3X_i,3Y_i\) differ), giving the geometrically integral switch curve. The score has poles of orders \(2,3,3\) at its three branches \((\infty,\infty),(\infty,Y_i),(X_i,\infty)\); this follows by expanding the two simple-pole maps at infinity. Hence the score degree is eight. The lifted equation in \(W\) is irreducible cubic over the switch field because its RHS has a pole of order two at the first branch. The resulting field has degree eight over \(\bar k(W)\).

At \(W=\infty\) the residue \({\cal R}_i\) has precisely the following pole types.

- At the three branches over \((X_i,\infty)\), put \(v/W\to\rho,\rho^3=1\). Then \(u-X_i=f'(X_i)/v+O(v^{-2})\), \(T_{C_i}N_i\sim-f'(Y_i)v^2\), \(\Delta_i\sim j_iv^2\), \(R_i\sim f'(X_i)^2/v\). If \(\rho=1\), the pair phase tends to \(\tfrac23(f(X_i)-f(\zeta))\). If \(\rho\ne1\), use \(Q(v,W)=O(W^{-1})\) from the fixed score displacement, which gives pair phase \(\rho(\zeta-X_i)W^2\). In both cases \(\partial_z\varphi(M,(\zeta,W))\to j_M Q'(\zeta,Z)\), by differentiating the limiting \(j_M Q(z,Z)\). Thus exactly one branch is an unramified pole of order one in \(W\), and the other two have order three.
- At \((\infty,Y_i)\), the derivative and determinant are of order \(W^2\), the head factor of order \(W^3\), and the pair phase of order \(W^3\); the residue is bounded.
- At the high-diagonal branch over \((\infty,\infty)\) with \(u\asymp W^{3/2}\), the anchored determinant and switch derivative have order at most \(u^2\) (the determinant has a genuine \(u^2\) leading term), the head and pair phases order \(u^3\). This residue is again bounded.

The unique unramified \(W^1\) pole shows \({\cal R}_i\) generates its whole degree-eight field: at its restriction to any subfield containing \(W,{\cal R}_i\), every place above would have the same relative order in \(W\); there is only one such place and it is unramified. Constants are algebraically closed, so there is no residue-degree factor. In particular the two proportional actual \(A_i\)'s identify the two entire switch residue fields over \(W\). The multiset of ratios of their \(W^3\)-leading coefficients to the unique \(W^1\)-coefficient must agree, and this multiset for leaf \(i\) is
\[
\{-3\omega^2/(2Q(\zeta,X_i)),\ -3\omega/(2Q(\zeta,X_i))\}.
\]
Here \(\omega\) is a primitive cube root of unity. Equality implies \(Q(\zeta,X_-)=Q(\zeta,X_+)\), so \(X_-+X_+=-\zeta\) since the two heads are distinct. The argument holds for **both** primitive head roots, giving a contradiction.

Thus FT/FT, FT/HD and HD/HD are all paid. A mixed high-diagonal/other pair was already paid by its unique fractional jet, and a finite-tail versus either rational finite-head or both-comparable ordinary pair is impossible from leading pole sets: the finite-tail first coordinate is finite at \(q=0\), whereas the other has a pole at both such points or goes to infinity as \(t\to0\). A nonrational finite head versus a finite tail cannot be homologous by degree. Therefore *any* branch with a finite-tail or high-diagonal leaf is now excluded.

## 3. Both comparable leaves: primitive gap cover

Call a leaf comparable if its raws are both of order \(W\) with leading gap \(+W\) and leading normalized center \(k\), \(k^2=-5/3\), as in the tangent note. In a paired comparable homothety, the middle tangent subtractions agree: when both \(a_i\ne0\) this follows from the \(t\)-jet in §5 of that note, and when both \(a_i=0\) it follows by comparing the leading \(t^{-1}\) coefficients. Unequal orders are impossible. At \(z=\zeta\) the common \(B_i\) has a simple pole from the literal middle head factor. Thus the homothety gives \(A_+=A_-/\lambda\) **on this specialization**, even if its original tangent translation is nonzero.

The selected comparable branch is Henselian across \(z=\zeta\): the normalized score and leading gap-determinant have independent derivatives in the normalized two leaf raws. Here the native switch denominator is live to leading order, and the equation specializes to \(\Delta(S_i,B)=0\), not the anchored switch \(N_i=0\) of §2. Let \(d=d(\zeta,W)\), \(j_B=\zeta-W\) and \(j,s\) be the unknown leaf gap and center. We get
\[
j^2=j_B^2(d-T_i)/d,\qquad
s^2=(4(d-T_i)/j-j^2-4\kappa)/3 .
\]
The chosen sign has \(j\sim W\). If \(T_i\ne0\) in the field, the gap is quadratic over \(W\); at \(W=\zeta\), \(j^2\) has a simple zero and the center square has a simple pole over the gap field. Thus the whole field is quartic and that place has tame ramification index four. Its gap is its unique quadratic subfield: two different quadratic subfields would make the quartic field biquadratic, incompatible with tame total index four. The function \(A_i\) generates this quartic field: its two comparable branches have common limit \(a_i\) but distinct \(W^{-1}\)-coefficients from \(d(c_i-5j_i/4-3k s_i/4)\) and the paid condition \(T_{C_i}s_i\ne0\); the plus-gap branch with leaf head \(-W\), tail \(-\zeta\) has a different leading value \(a_i+f'(X_i)/(-\zeta-Y_i)\). Three distinct values suffice, since the degree divides four.

If one \(T_i\) is zero and the other nonzero, proportionality of the \(A_i\)'s is impossible (degree at most two versus four). If both are nonzero, the common quartic field identifies their unique gap subfield, forcing \(T_-=T_+\) natively. Indeed the squareclasses of \((d-T_-)/d\) and \((d-T_+)/d\) are distinct for different constants, as the two disjoint cubic fibres have odd total root multiplicity. This uses no distinctness assumption on native outer scores.

Suppose \(T_-=T_+\ne0\). Since we compare the chosen comparable branches \(j\sim W\), the two gap functions are identical, and the two center functions have ratio \(\epsilon=\pm1\). The sign is fixed at both \(\zeta\)'s by the constant leading centers \(k_i\) of the original comparable pair. The limit of \(A_i\) on the chosen branches is \(a_i\), so the proportionality also scales these constants. On the opposite gap sign there are two branches: a finite head tending to \(\zeta\), whose limit after subtracting \(a_i\) is \(f'(Y_i)(\zeta+2X_i)/Q(\zeta,X_i)\); and a finite tail tending to \(-\zeta\), whose corresponding limit is \(-f'(X_i)/(\zeta+Y_i)\).

If \(\epsilon=+1\), matching the second limits at both \(\zeta\) forces \(Y_-=Y_+\), impossible. If \(\epsilon=-1\), the finite-head and finite-tail limits are interchanged. With \(q=Q(z,Z)\), the exact residue identity at \(q(\zeta)=0\) is
\[
H_X(\zeta):=\frac{\zeta+2X}{Q(\zeta,X)}
=\frac{(X-Z)\zeta-(Z^2+\kappa+2X^2)}{f(Z)-f(X)} .
\]
Matching at both values gives \(Y_+=F_Z(X_-)\), \(Y_-=F_Z(X_+)\), where
\[
F_Z(X)=2X+3Z+\frac{f'(Z)}{X-Z}.
\]
In fact the product \((\zeta+F_Z(X))H_X(\zeta)\) is independent of \(\zeta\) and equals \(K_Z(X)=Q(F_Z(X)-Z,Z)/Q(X,Z)\). Multiplying the two matched limit relations cancels the homothety multiplier. Thus
\[
U_Z(X_-)=U_Z(X_+),\qquad J_Z(X_-)J_Z(X_+)=1,
\]
where \(U_Z(X)=f(X)+f(F_Z(X))\) by the equal native base scores, and \(J_Z(X)=f'(X)/(f'(F_Z(X))K_Z(X))\).
For each fixed \(Z\) no such family dominates \(X_-\): as \(X_-\to\infty\), \(U_Z\sim9X_-^3\) and \(J_Z\to1/16\). An \(X_+\) with corresponding pole either goes to infinity, giving product \(1/256\ne1\), or tends to the only finite pole \(Z\), giving \(J_Z(X_+)\to0\). By bounded-degree elimination there are only boundedly many native heads per actual \(Z\), and then the marked tails are given by the same native \(F_Z\) formulas and the physical exact score word. This is \(O(nL)\) actual candidate words.

## 4. Both comparable leaves at zero native increments

If both \(T_i=0\) natively, the chosen negative-to-\(j_B\) branch has \(j=W-\zeta\) and
\[
s^2=-(5W^2+2\zeta W+5\zeta^2+8\kappa)/3 .
\]
Its quadratic extension is nonsplit by the fixed middle-head gate in §1. Again \(A_i\) generates it, by the different first coefficients on the two comparable branches, so we may match their signs by a constant \(\epsilon\) at both \(\zeta\)'s.

On a comparable branch the first fixed-anchor log jet is \(d(c_i-5j_i/4-3k s_i/4)\). The part of the second jet depending on \(\zeta\) is
\[
\zeta\,d(-2c_i-19j_i/8-21k s_i/40).
\]
To see this, the reference gap and center have \(j/W=1-\zeta/W\) and \(s/W=k(1+\zeta/(5W))+O(W^{-2})\), hence \(uv/W^2=-2/3+\zeta/(3W)+O(W^{-2})\). Insert these in the first homogeneous anchor correction
\(-j c_i/Q(u,v)-s^2 j_i/(2juv)+s s_i/(2uv)\). The other second-order homogeneous terms use only the limiting raw ratios and hence have no \(\zeta\) dependence.

Compare both \(\zeta\)'s and both signs \(k\). The two independent even equations give \(T_{C_+} c_+\) and \(T_{C_+} j_+\) in the same proportion as \(T_{C_-} c_-\) and \(T_{C_-}j_-\) (determinant \(-39/8\)); the odd equation gives the proportionality for \(T s_i\) with sign \(\epsilon\). The base native scores are the same nonzero value. Since \(d=j_i^2 c_i\), \(T d=0\), and \(T j_i=-3j_i s_i\ne0\), the even equations force \(j_+=\eta j_-\), \(\eta^3=1\). From
\[
T s_i=\tfrac32(s_i^2+j_i^2)+2\kappa,\qquad
s_i^2=(4d/j_i-j_i^2-4\kappa)/3
\]
the odd equation gives \(s_+=\epsilon\eta s_-\), and \(\eta=1\) if \(\kappa\ne0\) natively. Thus the two actual outer leaves agree in raw score roles if \(\epsilon=+1\), which is not live. If \(\epsilon=-1\), their scores are reflected and swapped natively.

The last possibility is paid without presuming signed-score injectivity. Let \(\rho(a)\) be the unique true bank mate, if it exists, with \(f(\rho(a))=-f(a)\) modulo \(p\); define \(S(a)=f(a)+f(\rho(a))\) as an exact integer. The actual outer increment is the nonzero fixed word difference \(S(Y_-)-S(X_-)\). Choose the actual \(X_-\) first. A prescribed nonzero \(S(Y_-)\) has divisor-many true pairs \((Y_-,\rho(Y_-))\); if it is zero, \(S(X_-)\) is a prescribed nonzero exact integer, so the other anchored pair is divisor-thin before choosing \(Y_-\) in \(O(n)\) ways. Then read the rest of the actual word at exact scores. This is the required \(O(nL)\) payment.

## 5. Mixed comparable versus finite-head, and exact remaining branch

A comparable leaf cannot pair with a nonrational finite-head jet (degree-three matched, or genuine quadratic conjugate alias) by the first-coordinate boundary degrees. If the comparable denominator tends to zero, it also cannot match any finite rational-alias coordinate. Otherwise its first coordinate has form \((\beta q+\pi(z+2Z))/(a q)\). The rational alias \(u=\omega z\) (\(\omega=1\), or a cube root of unity in the pure field) has first coordinate proportional to
\[
\frac{F(z)q_A(z)}{q(z)P_A(z)},\quad
q_A(z)=Q(z,X/\omega),\quad P_A=a_A q_A+\pi_A(z+2X/\omega),
\]
where \(F(z)=\beta_A q+\pi(z+2Z)\), \(\pi\pi_A\ne0\). The two native cofactor root sets are disjoint by score injection. At poles \(q=0\) the numerator is nonzero, and \(P_A,q_A\) are coprime. To match the degree-two comparable coordinate one must cancel all factors of \(P_A\) using \(F\). If \(P_A\) is linear but \(F\) quadratic there is an extra pole at infinity; if both are linear their roots differ. Thus the only possibility is proportional quadratics, giving the alias coordinate proportional to \(q_A/q\). An affine relation with the comparable coordinate would make \(q_A=q+c(z+2Z)\) by comparing leading coefficients, which on comparing the next two gives \(X/\omega=Z\), impossible by distinct native head scores.

All comparable and mixed cases are now excluded, and the matched/matched case is covered by the earlier critical-value argument. A matched cubic head cannot pair with an alias of rational or quadratic degree by leading first-coordinate descent. Therefore the remaining homothety requires **two finite-head aliases** at every generic tail-pole valuation on the surviving one-reference cover. In a nonpure measuring field rational and genuinely quadratic aliases cannot pair by descent; in the pure cubics both are rational. No assertion is yet made that the alias/alias covers are absent or paid.

[Exact sparse Laurent checks](../experiments/b09_middle_switch_residue_anchors.mjs) replay the switched FH primitive and matched residue orders and the two-\(\zeta\) comparable second jet. Together with the preceding tangent note, these are checks on exact algebra, not numerical evidence for a missing global graph estimate.
