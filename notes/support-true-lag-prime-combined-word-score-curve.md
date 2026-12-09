# The combined quadratic word at a genuinely lag-dividing small prime

**Single-prime operator on actual score bins; unrestricted cubic E8 OPEN.** This is not the freely sampled two-prime sieve in [c96f5b19](https://github.com/Su-long-ai/math/blob/c96f5b19c6895b17c8609551873132117a4c6b05/notes/support-original-fixed-head-d1-odd-and-joint-contact.md). The conditioning below is the original predicate \(q\mid t\) on the same octet.

## 1. The physical projection and the operator

Let \(f(X)=X^3+\kappa X\), \(q>3\) prime. On the original common integer \(C\) use
\[
 E=(a,y,A,Z),\quad F=(b,v,B,V),\quad
 g_E=f(a)-f(y),\quad g_F=f(b)-f(v),\quad t=g_E-g_F,
\]
\[
 f(A)-f(Z)=g_E-C,\quad f(B)-f(V)=g_F-C.
\]
Fix \(a,b,C\). The *true* \(q\mid t\) mask is exactly the direct sum of blocks \(u=g_E=g_F\bmod q\). In a block \(w=u-C\bmod q\), at most three \(y\) and at most three \(v\) residues occur; for each pair the two remaining shores are precisely the raw points of
\[
       \Gamma_w:\ f(A)-f(Z)=w,\qquad f(B)-f(V)=w .
\]
This reduction neither samples \(q\) nor assumes it was the originally attached large prime. It may be any supplied small prime actually dividing this lag.

All following formulas are over \(\mathbb F_q\). Put \(\ell=a-b,\ e=y-v,\ j=a-y,\ k=b-v,\ r=A-Z,\ s=B-V\), and
\[
 \begin{split}
 D_1&=\ell-A+B,\qquad D_2=e-Z+V,\qquad D=jk-rs,\\
 G&=f(a)-f(b)-f(A)+f(B),\\
 N&=\ell e-(A-B)(Z-V)=\ell D_2+eD_1-D_1D_2,\\
 H'&=GN/(D_1D_2),\qquad I=C(j-r)ks(k-s)D,\qquad J=H'/I.
 \end{split}
\]
The operator \(K_q=\chi_q(J)\) is extended by zero on the exact **raw modular** holes: a vanishing \(G,N,D_1,D_2,I\) or the unary \(j,r\) of the signed live chart. In particular \(Cjk=0\) is treated as inactive. Evaluating a reduced rational on an integer raw \(0/0\) at \(q\) can instead depend on additional digits; that alternative is not this finite-field operator.

Uniformly for all fixed parameters on this chart,
\[
            \|K_q\|_{\ell^2(\Gamma_w)\to\ell^2(\Gamma_w)}
                        \ll q^{3/4}. \tag{1}
\]
The norm is counting measure. This holds on the full residue chart, so all separate restrictions and weights on true rosters (after folding) are allowed. It remains true up to an absolute constant on the entire \(u\)-direct sum, since the at most \(3\times3\) matrix of \(y,v\) components costs at most 3. No factor for the number of common score residues is lost.

## 2. A private odd place, including head aliases

For \(w\ne0\), the plane cubic is geometrically integral. A line factor must have \(V=\omega B+c\); the cubic and quadratic coefficients give \(\omega^3=1,c=0\), which forces \(w=0\). There is no vertical or infinity-line factor. Smoothness everywhere is not required. We use the smooth normalization. For \(w=0\), the unit gaps \(r,s\) remove the diagonal; the remaining chart is the smooth conic \(A^2+AZ+Z^2+\kappa=0\) if \(\kappa\ne0\bmod q\). If \(\kappa=0\bmod q\), the surviving geometric components are two lines of slopes primitive cube roots. When these are nonsplit the physical unit-gap chart is empty. In the split case work separately on each source and target line.

### Distinct head residues: \(\ell\ne0\)

Fix a source and set \(B_0=A-\ell\). On the geometric fiber \(B=B_0\),
\[
             G=3\ell(a-A)(A+b),\qquad N=\ell D_2.
\]
The zero values of this \(G\) remove \(O(1)\) source points. The fiber above \(B_0\) is simple outside an \(O(1)\) source set, by the discriminant of the target equation in \(V\) (or trivially on a line). On the cubic or conic no branch there has \(D_2=0\), apart from \(O(1)\) sources: it would require
\[
       f(A)-f(A-\ell)=f(Z)-f(Z-e).
\]
This is a nonzero quadratic in \(A,Z\), since \(\ell\ne0\). It cannot contain either the cubic or the conic: for the latter it lacks the \(AZ\) coefficient. On the cubic, among the three geometric roots of \(V\), at most one has \(D=0\) (since \(r\ne0\)), and at most one has \(k-s=0\); \(s=0\) is impossible. Thus one root is good. On the conic, the same two tests cannot kill both roots generically. Killing both would give their sum \(2B_0-k-jk/r=-B_0\), i.e.
\[
              (A-Z)(3(A-\ell)-k)=jk,
\]
another quadratic not containing the conic (no term \(Z^2\), nonzero term \(A^2\)). The gap \(s=0\) is a finite conic exception. Hence \(D_1\) has a simple zero at a point where the other factors in \(J\) are units: it gives an odd pole.

On pure split lines write \(Z=\lambda_s A,\ V=\lambda_t B\). The factors \(D,k-s,s\) on \(B=B_0\) fail at only boundedly many \(A\). The only identically matching second-axis case is \(\lambda_s=\lambda_t=\lambda\), \(e=\lambda\ell\). There the exact identities along the whole target line are \(D_2=\lambda D_1,\ N=\lambda D_1(2\ell-D_1)\); the combined rational word **still has a simple pole**. Otherwise \(D_2\) is a unit at the pole except at boundedly many \(A\).

### Aliased head residues: \(\ell=0\)

These are not all physically absent at small \(q\). On the current score block,
\[
           G=f(V)-f(Z),\qquad H'=G\,\frac{V-Z}{e+V-Z}.
\]
If \(e=0\), use \(V=Z\), where \(H'=G\) has a simple zero (avoid finitely many \(Z\) giving \(f'(Z)=0\)). If \(e\ne0\), use a different geometric \(V_0\) with \(f(V_0)=f(Z)\) and \(V_0\ne Z-e\). Generically both nonidentical roots meet this latter inequality, because \(f(Z)=f(Z-e)\) is a nonzero quadratic. Omit critical values of \(f\) at \(Z\) and for \(f(A)=f(B)\); the excluded source points are finite. On the cubic there are three simple choices of \(B\), and \(D,k-s\) kill at most two as before. On the conic when \(e=0\), take \(B=A\): \(j=k\), and the only extra guards in \(I\) require \(r\ne\pm j\). On the conic when \(e\ne0\), each of the two eligible choices of \(V_0\) has two available \(B\)'s, all with \(s\ne0\) outside the critical values. If both fail, the sum of their gaps equals \(k+jk/r=-3V_0\). This can occur at only one of the two different \(V_0\)'s. On each prescribed pure split target line use \(V=Z\) if \(e=0\) and \(V=\zeta Z\), \(\zeta^3=1,\zeta\ne1\), otherwise. The target \(B\) is a nonzero linear multiple of \(Z\), and \(s,k-s,D,f'(V)\) are units for generic source. The chosen place in all cases has odd order in \(J\). It may itself be a deleted raw point; such a place detects ramification of the rational trace function on the open. This does not assign a nonzero kernel value to the raw hole.

## 3. Companion count, norms and effective rank

For the chosen target point and a varying source companion \(E'=(a,y,A',Z')\), failure of a unit \(D'_1,D'_2,G',D'\) restricts \(A'\), \(Z'\), \(f(A')\), or \(r'\) to prescribed finite menus. Each has \(O(1)\) rows on the active cubic, conic, or lines. This is true also for gap \(r'\): a fixed nonzero gap gives a quadratic, zero gap is already outside the chart. The only mixed numerator of degree two in the source variables is
\[
              N'=\ell e-(A'-B)(Z'-V).
\]
Its top monomial is \(-A'Z'\), so it contains no cubic, no conic (the pure squares would be needed), and no surviving nonzero-slope line (quadratic coefficient nonzero after restriction). It too gives \(O(1)\) exceptions. The same argument handles unary factors. The analogous polynomials are not identically zero on an active target component; raw holes per regular matrix row number \(O(1)\).

Except for boundedly many source rows and companions, \(J_EJ_{E'}\) thus has an odd place on the target normalization. Its quadratic cover is geometrically integral, with bounded ramification and genus. The [curve square-root bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) applied to this cover and the base yields an \(O(\sqrt q)\) Gram entry after the \(O(1)\) raw holes are removed. The generic Gram row sum is \(O(q^{3/2})\); discarded source rows give \(O(\sqrt q)\) in operator norm by Frobenius. Constant-size component sums do not change (1).

A fixed active component block has residue rank \(O(q)\), and generically effective rank at least a constant times \(\sqrt q\): the component has \(q+O(\sqrt q)\) points and at most \(O(1)\) raw holes per regular row, so \(\|K_q\|_{\mathrm{HS}}^2\gg q^2\); divide by \(\|K_q\|_{\mathrm{op}}^2\ll q^{3/2}\). In particular this is not a bounded-rank signed detector. The Frobenius lower alone forces \(\|K_q\|_{\mathrm{op}}\gg\sqrt q\) on such a component. For the full \(u\)-direct sum the rank bound is only \(O(q^2)\).

## 4. Exact weighted statement and what it does not imply

For arbitrary complex *separate* weights on true rows, let \(\widetilde\alpha_u,\widetilde\beta_u\) be their sums at each actual residue \((y,A,Z)\), \((v,B,V)\) of the stated score block. Then exactly the desired signed scalar on the \(q\)-divisible octets, with the specified live chart, satisfies
\[
  \left|\sum_{E,F:\,q\mid t}\alpha_E\beta_F\,\chi_q(J_{E,F})\right|
   \ll q^{3/4}\sum_{u}
             \|\widetilde\alpha_u\|_2\|\widetilde\beta_u\|_2 . \tag{2}
\]
The score-binned product is more precise than one Cauchy over \(u\). If one additionally fixes an exact lag \(t_0\equiv0\bmod q\), first direct-sum the actual \(g_E=h,\ g_F=h-t_0\) pairs; inside each uses the same bounded operator. This does not allow an arbitrary late tuple-dependent mask or old phase to be inserted as a separate weight. A completely general edge weight can only be bounded using a matrix norm, for instance the nuclear norm of its fully folded edge matrix multiplied by the operator norm.

An example of a genuinely useful *conditional* comparison: if the absolute folded atom on each shore is at most \(L\,q^{-2+\eta}\) times its whole weight and the same chart has positive mass \(\gg UV/q\), (2) is at most \(LUVq^{-5/4+\eta}\) for shore weights \(U,V\). The lower and cold-fold hypotheses are not consequences of the completion. In an imbalanced fixed-\((a,b,C)\) group the two distributions of \(u\) can even have disjoint support; symmetric Cauchy positivity is a statement about the complete symmetric physical roster, not about every fixed-head pair. No original old-prime transfer and no above-self lower are implied.

Even exact common \(t_0\) and equality of all four upper roots do not force the sign. For \(f=x^3\), \(q=7\), fix \(E=(1,4,48,18)\), fix \((b,v)=(3,41)\), and take \(F_+=(3,41,34,15)\), \(F_-=(3,41,33,2)\). Direct substitution gives \(C=-104823,\ t=68831,\ u=0,\ w=5\) for both records. Each octet has eight distinct integers and raw live factors at this genuinely lag-dividing \(7\). For the two, respectively, the reductions of \(GN D_1D_2 I\) are \(2,3\bmod7\). This product has the quadratic sign of \(J\) on the live chart. Thus equal positive target weights give exact signed zero with two true nonzero summands even on this exact-lag subblock. This last identity is not an excessive-weight counterexample; it only excludes a pointwise sign or positivity inference from the shared native curve.
