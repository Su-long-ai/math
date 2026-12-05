# An original zero-projector mark gives no native angular mode from its local lift data

This is the local diagnostic for [the one-label complete projector](support-one-large-label-complete-projector.md). It does not replace a sparse integer row set by its local completion when proving a scalar estimate.

Use an actual oriented pair \(E,F\) at the same exact nonzero level \(t\), with \(d_R,P_R\) the first and second signed raw moments (write \(Q_R=P_R\)). For any fixed integer \(\lambda\), its literal projector is
\[
 N_\lambda=Q_Ed_F-Q_Fd_E+\lambda d_Ed_F(d_E-d_F).
\]
Let \(q>3\) be an actual attached prime with \(q\mid N_\lambda\), \(q\nmid d_Ed_F\), and pairwise distinct raw roots on each row modulo \(q\). The ordinary finite unit character of \(N_\lambda\) at \(q\) is missing on this chart. A proposed rescue is to keep the *same* prime label and apply a nonprincipal finite character to the angular unit \(N_\lambda/q^{v_q(N_\lambda)}\bmod q\). The following shows exactly what extra information that would require.

## 1. Fix one whole row, one real head and both true level and ordinary defect

Fix \(E\) as a complete actual integer row. For \(F=(x,y,u,v)\), keep the first real root \(x\) fixed, its entire old native residue tuple fixed, and fix its literal exact \(d_F\) and \(t_F=t\) as elements of \(\mathbb Z_q\), not only their residues. Allow the other three roots to range over the corresponding completed local solution set. A Haar parameter on this set is \(Q_F\) over its entire old residue class \(Q_F^{\rm old}+q\mathbb Z_q\).

Indeed the map from the three unread roots to \((d_F,Q_F,t_F)\) has columns
\[
 s_i (1,\,2r_i,\,3r_i^2+\kappa)^t
\]
where \(s_i\in\{\pm1\}\) is the actual row sign. Subtract \(\kappa\) times the first row from the last. The determinant is \(6\prod_i s_i\) times the Vandermonde of the three unread roots, a \(q\)-adic unit. The congruence version of the inverse function theorem needs no analytic input here: at each step \(q^j\to q^{j+1}\) the three coefficients of the new raw digits solve the same invertible linear system over \(\mathbb F_q\). Thus each choice of the three observable digits has exactly one actual completed residue tuple above the old tuple, at every depth. The two coordinates \(d_F,t_F\) can be fixed at any choice of compatible higher digits, in particular at their true exact integers. This proof works even when \(q\mid t\); when \(q\nmid C(E,F)\) it is on the genuine non-basepoint projector branch too.

After these fixings all factors in \(N_\lambda\) other than \(Q_F\) are fixed and the coefficient of \(Q_F\) is the unit \(-d_E\). Consequently \(N_\lambda\) is uniform on \(q\mathbb Z_q\), with its complete old residue (zero) held fixed. If a true higher-depth congruence \(q^j\mid N_\lambda\) is additionally given, it is uniform on \(q^j\mathbb Z_q\) instead. If the exact valuation \(v_q(N_\lambda)=j\) is given, its angular component is uniform in \(\mathbb F_q^\times\), not forced to lie in any nontrivial character sector. All other old root and score residues, side roles, original prime name and first actual head were unchanged. One could also start with only the first head of \(E\) fixed and the same true \(t,d_E,Q_E\); fixing its whole row made the negation of a local type transfer stronger.

For every nonprincipal \(\chi_q\bmod q\), the conditional expectation of \(\chi_q(N_\lambda/q^j)\) here is exactly zero. It remains zero with any weight that depends only on the previously fixed data and the valuation, including an arbitrary multiplier of that valuation. For a fixed set of actual prime names the same argument applies independently to the local product at those primes; the imposed integer \(t,d_F,x\) are the same scalars in every factor. The statement is about lifts and typing, not about existence of simultaneous integer representatives in the original \(A\).

## 2. The precise finite diagnostic on true integer weights

For a true chosen graph, chosen \(q,j\) and its genuine original weights, write \(m_u\) for the total edge weight in its actual angular bin \(u\in\mathbb F_q^\times\), and \(W=\sum_u m_u\). The exact orthogonality identity is
\[
 \frac{1}{q-2}\sum_{\chi\ne1}
 \left|\sum_u m_u\chi(u)\right|^2
 =
 \frac{(q-1)\sum_u m_u^2-W^2}{q-2}.
\]
An averaged nonprincipal angular lower therefore needs **above-uniform angular bin energy on the same actual weighted graph**, after the exact depth choice and before selecting modes. A single nonprincipal coefficient of size \(\alpha W\) already requires excess \((q-1)\sum m_u^2-W^2\ge \alpha^2W^2\); the corresponding averaged claim is stronger by the number of modes. Pure positive mass at \(q\mid N_\lambda\) or even at a fixed valuation \(j\) gives no such excess in §1. A mask depending on the nominated character cannot be interchanged with Haar averaging. Neither this diagnostic nor the local null model obstructs a genuine sparsity/archimedean theorem on the actual \(A\) that forces a different angular distribution. No unrestricted scalar counterexample is claimed.

The [finite regression](../experiments/support-native-projector-angular-lift.js) starts with the actual two pure rows on \(t=11339\), using their own real \((q,\lambda)=(71,17),(149,7),(197,12)\) tests with signed ambient isolation. It enumerates all 66,051 compatible two-digit \(Q_F\)-lifts at depth \(q^3\), with the original first root and fixed \(d_F,t\) constraints. At exact depth one each angular unit occurs \(q\) times; at exact depth two each occurs once; a single residue remains in depth at least three. This finite computation is deliberately not reported as new integer points at exact \(t\).
