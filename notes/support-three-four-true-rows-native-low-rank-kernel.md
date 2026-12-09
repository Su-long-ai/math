# Three and four genuine rows: simultaneous low-rank models for the original words

**Unrestricted scalar eighth moment remains open.** This theorem handles a different type of physical structure from the [two-row projective rechart receiver](https://github.com/Su-long-ai/math/blob/1b6efc4cd825fb2a69a59a2346fbdad234f0f79f/notes/support-two-real-rows-separate-projective-recharts.md). It permits two or three *independent* column parameters **per word**, different parameters for the two words. It does not assert the existence of any such representation on an unrestricted excess.

Keep the two original, unnormalized words \(H=H',I\), and the same real lag-quartet row/column population at fixed nonzero exact integer \(t\) and its actual ordinary marked prime \(p\mid t\). For \(q=3\) or \(4\), outside tuples containing one of a fixed collection of \(\mathcal L n^5\) bad ordered row pairs over all bins, every \(q\) actual rows satisfy the following: given *any* two independent-of-column scalar equations
\[
       \sum_{r=1}^q\alpha_r H_r=h,\qquad
       \sum_{r=1}^q c_r I_r=c,\qquad \boldsymbol\alpha,\mathbf c\ne0 ,
\]
their common genuine physical columns number \(O(n)\), not \(O(n)\) per first lower head. Coefficients and target values are in the algebraic closure of the actual residue field, may depend on all \(q\) upper rows and on the entire palette, but cannot vary with the still-free lower quartet. No support overlap of the two coefficient vectors is assumed.

Consequently suppose a subgraph has the property that every \(q\) rows admit at most \(m\) pairs of scalar equations as above covering their common selected columns. Its matched marked mass is
\[
             \ll \mathcal L ((1+m)n^5)^{1/q} E_8^{1-1/q}.
\]
In particular this applies if on the subgraph each of the two actual words is given by its own rank-\((q-1)\) model, even with arbitrary row offsets: \(H(x,y)=h_x+\mathbf a_x\cdot\mathbf h_y,\ I(x,y)=i_x+\mathbf b_x\cdot\mathbf i_y\), with vectors of length \(q-1\). The column factors and row factors may be chosen anew in every actual \((t,p)\) bin. Take one linear dependence of the \(q\) row vectors for each word separately. No prediction of a single absolute word after a single upper row is made.

## The clean row tuples cost only the intended exceptions

Notation and finite/open chart are those of the [direct true two-row proof](https://github.com/Su-long-ai/math/blob/1438ce5d879acfc2fe0a60430296a5be75fb0e71/notes/support-direct-two-real-rows-relative-H-I-kernel.md). For \(f=X^3+\kappa X,\ p>3\), put \(B_r=b_r-a_r,\ u_r=v_r-y_r,\ j_r=a_r-y_r,\ k_r=b_r-v_r,\ g_r=f(b_r)-f(a_r),\ G_r=f(a_r)-f(y_r)\). For the lower quartet use \(D=Z-A,\ w=V-Y,\ J=Y-A,\ K=V-Z=J+w-D,\ P_A(X)=f(A+X)-f(A),\ T_r=P_A(D)-g_r\). The native lag gives \(f(A+J+w)-f(A+J)=P_A(D)\), and
\[
 H_r=T_r\Big(1-\frac D{D-B_r}-\frac w{w-u_r}\Big),\qquad
 I_r=k_r K(P_A(J)+G_r)(J+j_r)(K+k_r)(JK-j_rk_r).
\]
Use the strict genuine finite/unit charts in the linked proof, including \(T_r\ne0\); prior negligible chart exceptions are charged **per original marked edge** before sampling rows. In the following exclusions the objects being charged are instead bad **upper-row pairs**:

* \(j_r,u_r,B_r,G_r\) must each be different on different rows. For every ordered pair \(s,\ell\), including \(s=\ell\), put \(B=B_s,\ u=u_\ell\) and exclude \(u=\pm B\) and \(4\kappa+B^2+Bu+u^2=0\). Exclude \(k_r=-j_r\) on every single row.
* For distinct rows all displayed comparisons are a nonzero fixed polynomial in two physical slots of each row. The opposite-four-slot divisor bound of the direct kernel gives \(\mathcal L n^5\) pairs per comparison: exact zero leaves \(O(n^3)\) quadruples and at most \(\mathcal L n^2\) completions by the nonzero exact binary score/ordinary cancellation split. For nonzero integer evaluations there are only \(\mathcal L\) possible primes, then a further true root and the native cubic congruence give the other mate in that row; the other row's exact binary score closes the count.
* For \(s=\ell\), freeze \(a,b,y\) and eliminate \(u\) between each fixed equation \(u=\pm B\) or \(u^2+Bu+B^2+4\kappa=0\) and \(f(y+u)-f(y)-f(b)+f(a)=0\). Its monic-root product is a nonzero polynomial in the three frozen inputs: over the generic \(a,b\) all candidate roots \(u\) are nonzero, and each second polynomial has leading coefficient \(3u\) in \(y\). Exact zero of the product gives \(O(n^2)\) triples, followed by \(n\) last roots and divisor-many primes of the nonzero exact lag. Otherwise only divisor-many primes and at most two residues for the last root are possible. For \(k=-j\) one has \(v=a+b-y\); \(f(a+b-y)-f(y)-f(b)+f(a)\) is a nonzero cubic in \(y\) (leading term \(-2y^3\)). The same count holds. Thus there are \(\mathcal L n^3\) marked single rows in these exclusions; a second row at their exact lag costs \(\mathcal L n^2\). As usual clear fixed denominators and delete the fixed bad primes already outside the ordinary chart.

## No two-dimensional component

Use algebraic geometry over \(k=\overline{\mathbf F}_p\). For fixed live \(A,D\), the function \(\sum\alpha_r H_r\) in \(w\) has a genuine simple pole at \(u_s\) for every \(\alpha_s\ne0\), since \(u_s T_s\ne0\) and the \(u_r\)'s are distinct. It is therefore nonconstant; finitely many \(w\)'s satisfy its prescribed value. For \(w\ne0\), the native lag has degree two in \(J\) with leading coefficient \(3w\). Any surface in the genuine fibre must therefore dominate \((A,D)\).

Treat \(A\) as transcendental, choose a generic-fibre component with \(D\) varying, and take a place on its normalization over \(D=B_s\), where \(\alpha_s\ne0\). All \(T_r(B_s)\) are nonzero over \(k(A)\), and the other rows have \(B_r\ne B_s\). Unless the residue of \(w\) is some \(u_\ell\), including possibly \(u_s\), the \(D\)-pole in \(\alpha_s H_s\) is unique and cannot cancel; \(w=\infty\) gives no cancellation either. Hence \(w=u_\ell\) at that place; write \(u=u_\ell,B=B_s,\gamma=u-B\ne0\). The lag forces \(J\) finite there. Specializing the \(I\)-equation produces a polynomial equality on the conic
\[
    f(A+J+u)-f(A+J)=f(A+B)-f(A).
\]
In fact this specialization sees the whole irreducible conic: \(A\) remains transcendental and \(J\) is a root of its equation. To see irreducibility, in affine-linear coordinates \(A+J+u/2,\ A+B/2\), the equation is
\[
 3u(A+J+u/2)^2-3B(A+B/2)^2=(B-u)[\kappa+(B^2+Bu+u^2)/4]\ne0 .
\]
Both quadratic coefficients are nonzero; this is a smooth geometrically irreducible affine conic. As polynomial in \(A\) over \(k[J]\) it is quadratic with constant invertible leading coefficient \(3(u-B)\). Thus \(J\) is transcendental and its function field has degree two over \(k(J)\). More explicitly, when the term \(3J A^2\) of \(P_A(J)\) is reduced using the conic, its resulting coefficient of \(A\) is
\[
             -3J(u+B)(J+u-B)/(u-B)\ne0 .
\]
Therefore \(S=P_A(J)\notin k(J)\).

Write \(K=J+\gamma\) and \(W_r=(J+j_r)(K+k_r)(JK-j_r k_r)\), a monic degree-four polynomial in \(J\). The specialized equation becomes
\[
     S\sum c_r k_r W_r +\sum c_r k_r G_r W_r=c/(J+\gamma).
\]
Independence of \(1,S\) over \(k(J)\) forces both coefficients separately: \(\sum c_r k_r W_r=0\), \(\sum c_r k_r G_r W_r=c/(J+\gamma)\). The latter is a polynomial on the left, hence \(c=0\) and its sum also vanishes.

On the support of \(\mathbf c\), the two coefficient vectors \((c_r k_r)\) and \((c_r k_r G_r)\) are independent when the support has at least two elements, since all \(G_r\)'s are distinct and \(k_r\ne0\). A single term cannot vanish. A two-term support is also impossible (it would force both monic polynomials zero). With a three-term support, all corresponding \(W_r\)'s span dimension at most one and so are equal by monicity. Comparing the coefficients of \(J^3,J^2\), namely \(j_r+k_r+2\gamma,\ \gamma(2j_r+k_r+\gamma)\), forces the \(j_r\)'s equal, excluded.

For four nonzero terms, the four \(W_r\)'s span dimension at most two, hence are collinear in the affine hyperplane of monic polynomials. The exact identity
\[
 W_r=(JK)^2+JK[(j_r+k_r)J+j_r\gamma]
       -j_r k_r[(j_r+k_r)J+j_r\gamma]-j_r^2k_r^2
\]
recovers \(j_r+k_r,\ j_r,\ j_r k_r(j_r+k_r)\) as affine-linear functions of the coefficients of \(W_r\) (successively use its cubic, quadratic and linear coefficients, with \(\gamma\ne0\)). The four triples \((j_r,k_r,j_rk_r(j_r+k_r))\) are thus collinear. Their \(j_r\)'s are distinct, so \(k_r=m j_r+b\) and the last coordinate is affine in \(j_r\). The polynomial \(X(mX+b)((m+1)X+b)\) agrees with an affine polynomial at four distinct arguments and has degree at most three. It must be affine identically: \(m(m+1)=0,\ b(2m+1)=0\). Therefore \(b=0\) and all four rows have \(k_r=0\) or all have \(k_r=-j_r\), both excluded. This eliminates the hypothetical surface.

The three fixed-degree equations (native lag and the two scalar readings), on the same fixed-degree open, now leave only boundedly many curves/points of bounded total degree in the four raw column coordinates. On each curve cut a nonconstant physical raw coordinate to its \(n\) possible residues. This proves the uniform \(O(n)\) genuine column count.

## Sampling and what it says

Let \(N=N_{t,p}\) denote an entire true marked bin, and let \(\rho\) be the selected edge density there. Independent sampling of \(q\) genuine rows with replacement and Jensen gives expected common selected columns at least \(N\rho^q\). The number of ordered \(q\)-tuples containing a bad pair is at most \(O_q(b_{t,p}N^{q-2})\) if \(b_{t,p}\) is the bad ordered-pair count there (repeated rows are already bad). A bad tuple has at most \(N\) common columns, every other tuple \(O(mn)\). Hence \(\sum N^2\rho^q\ll \sum b_{t,p}+mn\sum N\ll\mathcal L(1+m)n^5\). Hölder with \(\sum N^2\le\mathcal L E_8\) proves the statement. As before, restore any original-edge exceptions using the trivial whole-stock bound when \(E_8\le n^5\). No change of prime, resampling of a different stock or assumption of a positive signed signal is used.
