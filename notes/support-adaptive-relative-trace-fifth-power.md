# Every whole-first-row forecast of the actual relative determinant trace costs five powers

**Unrestricted scalar \(E_8\) OPEN.** A source may nominate its own exact *relative trace*, arbitrary from the entire first four-root row; every such prediction is now paid at \(M^{o(1)}n^5\) on the original octets. The exact tangent proof for trace \(\pm2s\) is used only on **pairs of source normals**. The target trace need not be tangent and its own elliptic curve need not have rational 2-torsion.

## 1. Statement and real cuts

Fix \(f(z)=z^3+\kappa z\), \(\kappa\) fixed, and \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(L=M^{o(1)}\). On the actual four signed slots in one fixed orientation, attach
\[
 M_E=\begin{pmatrix}a&b\\B&A_0\end{pmatrix},\quad
 a=i-j,\quad A_0=i^2+ij+j^2+\kappa,\quad
 b=o-p,\quad B=o^2+op+p^2+\kappa .
\]
For a genuine opposite row \(F=(x,y;u,v)\) use \(M_F=(\begin{smallmatrix}h&k\\K&H\end{smallmatrix})\) with \(h=x-y,\ k=u-v\) and the same actual cofactors. Its scalar level is \(\det M_F=s\). Write the polar pairing of determinant as
\[
 \langle E,F\rangle = \det(M_E+M_F)-\det M_E-\det M_F
                     =aH+A_0h-bK-Bk .
\]

**Theorem.** Given each whole true source row \(E\), nominate any value \(\lambda_E\) (or a short menu of \(J\) values) independent of the opponent's actual raw roots. The number of original ordered pairs of rows with \(\det M_E=\det M_F\) and \(\langle E,F\rangle\in\{\lambda_E\}\) is \(O(Ln^5)\), or \(O(LJ n^5)\) for the menu. Arbitrary nonnegative product weights \(\le1\) and further edge selections only decrease this upper. Here no critical-height assumption \(M\asymp n^2\) is needed. No structural assertion about how to *supply* such a menu is made.

Let \(U_s\) denote the number of actual rows at a genuine level. The binary difference divisor bound gives \(U_s\ll Ln^2\) and \(\sum_s U_s\le n^4\): choose the upper chord, then its required opposite lower score; if that score is zero, the upper score has \(O(L)\) true choices for \(s\ne0\) while equal-score lower pairs have \(O(n)\) choices. The zero level itself costs \(Ln^4\) octets by the same binary count. Discard actual zero gaps and zero cofactors once on each shore at global cost \(Ln^5\), using the fixed-\(\kappa\) cofactor equation, and the resulting \(O(n^3)\) row budget against the at-most-\(Ln^2\) opposite rows. Now a fixed actual matrix has at most four raw lifts: each nonzero gap determines its endpoints from the specified cofactor up to a quadratic root choice.

We also discard the resonance
\[
      4s=(h^3+4\kappa h)-(k^3+4\kappa k).
\tag{1}
\]
At fixed \(s\ne0\) this is a nonzero binary cubic difference, so at most \(L\) true gap pairs \((h,k)\). On each, the actual identity
\[
    3\bigl(h(x+y)^2-k(u+v)^2\bigr)=4s-h^3+k^3-4\kappa(h-k)
\tag{2}
\]
gives at most \(2n\) rows (choose actual \(x\), then both upper entries and the lower squared midpoint). The removed rows at each level therefore number \(\ll Ln\), costing only \(\ll Ln\sum_sU_s\). This happens before any incidence moments.

## 2. Every line, and then the two-source conics

**Thin affine lines.** Any affine line in full matrix coordinates holds at most \(L\) surviving physical rows. If \(h\) varies, \(H=\alpha h+\beta\) on the line and
\[
             (h-2\alpha)^2+3(x+y)^2=4(\alpha^2+\beta-\kappa).
\tag{3}
\]
This is a definite binary norm after clearing the fixed denominators. The coefficients have polynomial height: if at least two actual points occur, the affine slope and intercept are read from them. Each \(h\) reads the entire matrix on that line and hence boundedly many raw rows. If only \(k\) varies use the same argument with \(K\). If \(h,k\) are both constant, (2) is a prescribed nonzero binary norm off (1). To see uniformity for all such norms, reduce an integral nonzero binary norm to \(U^2-DV^2=C\ne0\). In the nonsplit quadratic field the ideals divide the prescribed integer \(C\), giving \(L\) choices by ideal divisors (at most two primes over each rational prime). Among bounded-height solutions per ideal, unit ratios give at most \(O(\log M)\) possibilities by the uniform lower bound on the height of a nontrivial real quadratic unit; an imaginary quadratic field has uniformly boundedly many units. The split case uses signed integer factors. Completing squares and scaling are fixed-dimensional, with polynomial heights throughout. Thus this argument does not presume a bounded-height rational parametrization from a nonphysical point.

**Two source normals.** Fix actual \(E,E'\) at the same level \(s\ne0\), with linearly independent matrices. The two target equalities cut an affine two-plane, when their common fibre is nonempty. Its direction is the polar orthogonal complement of \(\operatorname{span}(M_E,M_{E'})\). The determinant form on the whole four-dimensional matrix space is nondegenerate, so its restriction to that direction space is nondegenerate exactly when the restriction to the source span is. Its source Gram determinant is
\[
                  4s^2-\langle E,E'\rangle^2 .
\tag{4}
\]
In particular one must not consider \(M_{E'}=-M_E\) an independent source. Proportional matrices at one nonzero determinant level are only \(\pm M_E\), up to the already bounded physical lifts.

* **Off tangent, \(\langle E,E'\rangle\ne\pm2s\).** Intersect the true affine two-plane with the determinant level. Project to any two independent original matrix entries on the plane, leaving affine rational expressions for the other entries, of polynomial height. The attained trace values themselves are integers of polynomial height, since a physical target exists; unreached unbounded forecasts may be ignored. The intersection is an affine conic whose binary quadratic part is nondegenerate by (4). Complete squares. A nonzero resulting norm is \(L\) by the same arithmetic argument above; if the norm is zero the conic splits into at most two lines over \(\overline{\mathbb Q}\), and the preceding line bound applies. Thus the actual common-target multiplicity is \(\ll L\).
* **Tangent source pair, \(\langle E,E'\rangle=\pm2s\).** The common fibre is still a conic, possibly degenerate, and not the entire affine two-plane. Indeed an affine two-plane contained in \(\det=s\) would at any invertible point \(F_0\) have a totally isotropic two-dimensional direction inside \(F_0^\perp\). Since \(\det F_0\ne0\), this is a nondegenerate three-dimensional quadratic space, of Witt index one over the algebraic closure. Equivalently normalize \(F_0\) to \(I\); the directions would give a totally isotropic plane of traceless nilpotents in the nondegenerate determinant form on the three-dimensional trace-zero space. Project the conic to the actual two ordinary gaps \((h,k)\). If the projection has rank two it carries the same nonzero degree-two equation by an affine change of variables; if the rank is one or zero its image lies on a line. There is no assumption of generically finite projection on collapsed components. The [true two-gap source-adaptive curve bound](https://github.com/Su-long-ai/math/blob/c1faa6fdba3dd85289a99a69eebe660ff85a14b2/notes/support-dual-ordinary-prime-curves.md) applies at the true level, yielding common-target multiplicity \(\ll Ln\).

Finally the total number of **tangent source pairs** \((E,E')\) in this same actual level is \(O(LnU_s)\) by the [true rank-one trace receiver, its per-source bound](https://github.com/Su-long-ai/math/blob/5baa015fa9f3d530e2814149fcba1236d60c54bc/notes/original-relative-trace-parabolic-five-root-bound.md). This is where the two actual conics and the uniform two-torsion height theorem enter. It is not an input about an arbitrary \(\lambda_E\). Both hypotheses \(a bB\ne0\) and target nonzero \(k\) hold after our actual initial cuts.

## 3. Original full-shore aggregation

Let \(e_s\) count the original true edges at level \(s\) satisfying one selected source-side trace prediction. Cauchy in the actual target vertices gives
\[
 \begin{split}
 e_s^2
 &\le U_s\sum_{E,E'}\#\{F:\langle E,F\rangle=\lambda_E,\
                                 \langle E',F\rangle=\lambda_{E'}\}\\
 &\ll L U_s\bigl(U_s^2+n^2 U_s\bigr).
 \end{split}
\]
Here the off-tangent term is \(O(LU_s^2)\); the tangent term is \(O(LnU_s)\) source pairs times \(O(Ln)\) true common targets; the proportional pairs contribute at most \(O(U_s^2)\). In the proportional term the sign is kept: for opposite normals the two predictions can be compatible only with opposite levels, but allowing all \(U_s\) targets is already affordable. Since \(U_s\ll Ln^2\), \(e_s\ll LnU_s\), and summing over the actual levels gives \(\ll Ln^5\) after reinstating the paid cuts. A menu of at most \(J\) exact values follows by dispatching the \(j\)-th choices for each source separately, using blank forecasts when absent. For example source-dependent integer bands of width \(H\) cost \(O(Ln^5(1+H))\); any prescribed positive stock with fixed power excess therefore escapes every sufficiently short source-dependent band/menu. No additional prime attachment, projector, leaf draw or resampling is used in this aggregate.

The finite proof applies to each fixed valid signed orientation; any fixed-size palette of actual recuts can simply be split into its orientations. Neither a shared chamber with an unknown opponent, nor arbitrary per-record refreezing of the trace center, is implicit.


### Genuine relative eigenfields, and common determinant similitudes

The same bound holds if all source normals are replaced by \(L_0(M_E)\) for any one common rational determinant similitude \(L_0\) of polynomial height, e.g. \(L_0(M)=P M Q\) with fixed invertible rational \(P,Q\), or the composition with transpose. Indeed the two Gram degeneracy conditions in (4) are unchanged under the common quadratic scale, and all physical target conic estimates are unchanged. The tangent source count is applied to the **original** \(M_E,M_{E'}\); there is no demand that the transformed source be a new physical matrix. A separate transform depending on each source does not follow from this argument.

For an actual relative trace \(\lambda\), the global signed squareclass of \(\lambda^2-4s^2\) is precisely the eigenvalue field of \(\operatorname{adj}(M_E)M_F\), with the separate zero discriminant convention. **Any early squareclass forecast chosen after the whole first row** costs \(O(Ln^5)\): the zero class is the already paid tangent case; for a nonzero prescribed class \(D\) represented by a signed squarefree integer, \(\lambda^2-Dv^2=4s^2\ne0\) gives \(L\) possible polynomial-height integral \(\lambda\) by the binary norm argument of §2. One may ignore forecasts of height exceeding the actual discriminant bound. This converts it into a short exact affine trace menu; it does not infer a global class from local splitting. More generally the same proof works for \([(\lambda-c_E)(\lambda-d_E)]\) at distinct polynomial-height rational \(c_E,d_E\), completing the square with nonzero constant and clearing denominators.

For clarity about the pressure on actual rows, if a positive stock of total weight \(T\ge n^{5+\delta}\) has \(m_E(D)\) weighted mass at this eigenclass from its first row E, the theorem applied to each row's actual heaviest class gives \(\sum_E\max_D m_E(D)\ll Ln^5\). Thus on all but \(n^{-\eta+o(1)}\) of the original weighted stock, its source's heaviest conditional class has probability at most \(n^{-\delta+\eta}\). On each such source star a greedy step can select a new actual eigenclass outside the span of \(j\) previous classes while \(2^j n^{-\delta+\eta}<1\), so actual stars can support rank approaching \((\delta-\eta)\log_2 n\) of relative conjugacy fields. This uses only the same original relative trace, not independence of different prime draws or a common subgroup of the physical matrices.

## 4. What is and is not proved if the forecast also sees a fifth raw root

The proof of §3 does **not** assert the full bound for arbitrary \(\lambda_E(x)\) depending on the opposite head. In its Cauchy sum the two trace values would change with the same target \(x\), so the entire common fibre would no longer be one fixed affine two-plane.

There are two exact paid subbranches even with such adaptive fifth-root information. Fix \(E\) and then a true \(x\), set \(H=h^2-3xh+3x^2+\kappa\), and take its nominated true \(\lambda=\lambda_E(x)\). At every live target \(kK=hH-s\), the true discriminant
\[
 D_x(h)=(aH+A_0h-\lambda)^2-4bB(hH-s)
\tag{5}
\]
is a square, leading term \(a^2 h^4\).
* If (5) is singular but not a polynomial square, its squarefree part has degree two, and the rational square relation at integral \(h\) is a nonzero binary norm. A denominator of its square root can be bounded by the fixed denominator of its polynomial coefficients. This gives \(L\) possible h's, including the bounded roots of removed square factors. If (5) is a polynomial square, \(k=(aH+A_0h-\lambda\pm\sqrt{D_x})/(2B)\), \(K=(aH+A_0h-\lambda\mp\sqrt{D_x})/(2b)\) would give two nonconstant polynomial factors of the cubic \(hH-s\) in \(\mathbb Q[h]\). A rational root of this monic cubic is integral, and is a true equality \(f(x)-f(x-h)=s\ne0\) with the other raw value (not necessarily in \(A\)) of \(O_\kappa(M)\) height. The binary difference bound therefore makes only \(L\) exceptional \(x\)'s, paid by choosing one true upper mate \(y\) at each and the standard lower binary score cap. This treats even singular branches at arbitrary different forecasts for each \(x\).
* Smooth fibers with some rational nonzero 2-torsion are similarly paid by [Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032), uniformly at the actual polynomial height scale. There is an explicit bounded-height conversion: write the reversed quartic with coefficients \(a^2,b_3,c_2,d_1,e_0\) in ascending powers of \(t=1/h\), and \(v_0=w/h^2\) for a true square root \(w\) of (5). Setting
\[
  X=\frac{2a(v_0+a)+b_3t}{t^2},\qquad
  Y=\frac{2(X^2-4a^2e_0)t-2b_3X-4a^2d_1}{4a}
\]
gives \(Y^2=X^3+c_2X^2+(b_3d_1-4a^2e_0)X+
a^2d_1^2+b_3^2e_0-4a^2c_2e_0\), by expanding \((Xt^2-b_3t-2a^2)^2=4a^2v_0^2\). It is birational outside finitely many points, with the inverse obtained from the displayed \(Y\) and then \(v_0\). The two rational infinities exist because the leading coefficient in (5) is \(a^2\). Each h determines at most two \(k,K\) and thus boundedly many raw completions. Consequently these two subbranches sum to \(Ln\) targets per full E and \(Ln^5\) globally even for forecasts varying with the fifth raw head.

One cannot claim the remaining smooth branch always has this rational torsion. The actual pure-cube octet \(E=(3,25;50,52)\), \(F=(49,47;24,2)\) has \(s=10\), \((a,b,A_0,B)=(-22,-2,709,7804)\), true relative trace \(-321100\), and true fifth head \(x=49\). Its quartic (5) has its actual square at \(h=2\), but the cubic resolvent of the three root-pair partitions is irreducible mod \(29\): after making the resolvent monic by the usual leading-coefficient scaling it is \(Z^3-10Z^2-9Z-7\). Thus the smooth elliptic curve has no rational nonzero 2-torsion. This obstruction is not a lower bound on actual mate multiplicity or a counterexample to §3: it distinguishes the direct fifth-input point argument from the aggregate fixed-source proof.

[Exact regression](../experiments/check_support_adaptive_relative_trace.py) checks two-plane determinant degeneracy, the physical sign/proportional ledger on finite original dictionaries, many different exact per-source trace choices, and the genuine nonsingular no-2-torsion fixture. The original scalar proof still requires a true short-menu supplier covering enough of its hypothetical excess, or a different compatible global upper.
