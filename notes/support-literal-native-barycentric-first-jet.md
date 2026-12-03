# Literal B09 first jet on the genuine barycentric small-prime source

**Proved:** the actual, unchanged directed whole-record quotient has square first nonzero transport digit on the synchronized source, up to a single sign of the existing source residue. The normalized graph voltage is a first-jet vertex gauge on each such block. This is not a scalar-eighth upper and does not identify a new \(p\)- or \(q\)-character.

## 1. Physical setting and unit scope

Use a fixed centered cubic \(f(X)=X^3+\kappa X\), after the usual fixed rational depressing shift and division by the leading coefficient if necessary; discard primes of the fixed denominators and \(6a\). In the original dual-prime source let
\[
x=(x_1,x_2,x_3,x_4)=(x,u,y,v),\quad
x'=(A,W,V,B),\qquad
\varepsilon=(1,1,-1,-1),\qquad
t=\sum_i\varepsilon_i f(x_i)=\sum_i\varepsilon_i f(x_i').
\]
The old root-scale mark \(p\mid t\) and independent transverse \(q\mid h\) remain in force; \(h=f(x)+f(u)-f(A)-f(W)\). The new prime \(r\) is independent of both. Suppose the synchronized refinement has \(x_i'\equiv x_i\bmod r^m\) for a positive integer \(m\), and equal signed first and second moments modulo \(r^{2m}\). Distinctness of the four source residues and the normalized signed third moment forced by the exact \(t\) give the unit barycentric line.

On the nonsynchronous-above-\(2m\) part, the four exact root differences have the **same** valuation \(\nu\in[m,2m)\); put \(L=r^\nu\). Then
\[
(x_i'-x_i)/L=\lambda k_i\bmod r,\qquad
k_i=\varepsilon_i\Big/\prod_{j\ne i}(x_i-x_j),\qquad
\lambda\in\mathbf F_r^\times. \tag{1}
\]
All following expressions after reduction of leading coefficients are in \(\mathbf F_r\). The case of four differences divisible by \(r^{2m}\) is not claimed in (1) and needs a separate further refinement or count. This note uses only the scope of the simultaneous exact-\(t\) and congruent \(F_1,F_2\) source; it does not remove those tags.

## 2. Direct first-order calculation in the actual directed quotient

For one forward port use \(c=(z,w)\) and \(d=(z+L\alpha,w+L\beta)\). Put \(j=z-w\), \(G=f(z)-f(w)\), and \(\mathscr R(z,w)=z^2+zw+w^2+\kappa\). The literal quotient before crossing is
\[
\theta(c,d)=
 \frac{[f(z+L\alpha)-f(z)]
       [j^2\mathscr R(z+L\alpha,w+L\beta)-G(j+L(\alpha-\beta))]}
      {jG[L\alpha\,\mathscr R(w+L\beta,w)-L\beta\,\mathscr R(z+L\alpha,z)]}.
\]
This is the unchanged quotient in [the real crossing calculation](support-c08-cross-partition-phase-transport.md). Define
\[
 {\cal F}(z,w;\alpha,\beta)=
 \frac{\alpha f'(z)
  \{j[(2z+w)\alpha+(z+2w)\beta]-\mathscr R(z,w)(\alpha-\beta)\}}
 {G\{\alpha f'(w)-\beta f'(z)\}}. \tag{2}
\]
If the displayed difference, numerator coefficient, and denominator coefficient are units, the two numerator factors have valuation \(\nu\) each and the denominator has valuation \(\nu\). Expanding the literal expression at \((z,w)\) proves
\[
 r^{-\nu}\theta(c,d)={\cal F}(z,w;\alpha,\beta)\bmod r. \tag{3}
\]
In particular \({\cal F}(z,w;\lambda\alpha,\lambda\beta)=\lambda {\cal F}(z,w;\alpha,\beta)\). The cubic remainder is harmless at this order because \(\nu\ge1\).

Write \((a,c,b,d)=(k_1,k_2,k_3,k_4)\). Use the old forward first port \((x,y)\to(A,V)\), the forward second port \((u,v)\to(W,B)\), and the original directed whole-record gauge \(G_2/D_2\cdot V_f/U_f\) of [the fixed two-plane formula](support-switched-prime-two-plane-literal-fibres.md). Its first factor reduces to one; its second reduces to \(d f'(v)/(c f'(u))\). Therefore the genuine whole-record quotient \(Q_+\) has valuation \(2\nu\), and
\[
 r^{-2\nu}Q_+
   =\lambda^2 {\cal C}(x),\qquad
 {\cal C}(x)=
 \frac{d f'(v)}{c f'(u)}
   {\cal F}(x,y;a,b)\,{\cal F}(u,v;c,d). \tag{4}
\]
The actual reversed whole-record gauge has unit reduction one and the crossed recut quotient is the rational reciprocal, so the quadratic sign in (4) is the same in those orientations after their respective valuation normalizations. The single small-prime **nonprincipal** quadratic character on the unit part of \(Q_+\) equals \(\chi_r({\cal C}(x))\). It is thus genuinely nonzero and can be made positive in the synchronized source by the displayed source-residue factor, while retaining the original atom weights and not altering either original prime mark. It is **not** the older \(p\)- or \(q\)-quadratic character, and no unrefined block lower is asserted.

The same computation for the unchanged graph voltage
\[
 H=(G-D)\left[1+\frac{A-x}{(x-y)-(A-V)}
                      +\frac{W-u}{(u-v)-(W-B)}\right]
\]
gives
\[
 r^{-\nu}H=\lambda{\cal A}(x),\qquad
 {\cal A}(x)=-(f'(x)a-f'(y)b)
 \left[1-\frac a{a-b}-\frac c{c-d}\right]. \tag{5}
\]
Only the displayed gap-difference leading coefficients need to be units; if \({\cal A}=0\) the formula gives zero. On a common residue block modulo \(r^\nu\) with the three next moment digits fixed, the four next root digits lie in one affine barycentric line. Thus \(\lambda\) is the difference of the two line parameters. Equation (5) is a **vertex difference** there; (4)'s quadratic phase is a block constant. The Paley four-leg phase \(\chi_r(\prod_i (x_i'-x_i)/r^\nu)\) is likewise \(+1\) when the line parameters differ: the product of four barycentric denominators is \(\prod_{i<j}(x_i-x_j)^2\), and \(\prod_i\varepsilon_i=1\). These facts rule out a claimed saving by applying a full-residue Paley operator *after* restricting to these same blocks. The normalization is not evidence of voltage/quotient holonomy at a subsequent digit.

## 3. Exceptional roots and measured loss

The unit assumptions in (2)–(5), derivative units, and \(t\bmod r\ne0\) are bounded menus of polynomial numerators on the four genuine root coordinates, after fixed rational and Vandermonde denominators are cleared. They are not identically zero: the pure case on the ordered tuple \((1,2,4,7)\) modulo \(13\) has every stated unit, \({\cal C}=1\), and \({\cal A}=11\), as checked directly below. Taking the homogeneous leading portions under a common input scaling shows all needed nonzero numerators stay nonzero polynomials for each fixed \(\kappa\); factors in their leading products are precisely the pure factors at that sample. For \(t\ne0\) the coefficient restriction \(r\nmid t\) costs only its bounded prime divisor menu.

Actual source quadruples on any exact numerator-zero hypersurface number \(O_f(n^3)\) by the ordinary finite Cartesian polynomial zero bound. Their old \(t\ne0\) attaches only subpower many native \(p\)'s, and every genuinely marked partner at the same exact \(t\) is obtained by an outer true pair and a bounded-divisor menu of inner pairs of the required **exact** score. That is at most \(n^{2+o(1)}\) partners per source. Once the partner is exposed, the nonzero exact \(h\) has at most subpower many allowed root-scale \(q\)'s. Hence these exact exceptional sources cost at most fifth scale on the global two-marked measure. This is a global cost before attaching the independent small prime, not a pointwise bound for one prechosen \((p,q)\) or a charge for each mark repeated many times. For every remaining source, each nonzero polynomial numerator has polynomial height, so there are only \(O_{f,\alpha}(1)\) bad primes \(r\asymp n^\alpha\) if \(M\le n^{O(1)}\). Average this unit housekeeping on the original positive corpus before the small-prime co-binning. No cancellation is used to delete actual numerator-zero roots.

## 4. Reproducible true exact data

[Regression](../experiments/check_support_literal_native_barycentric_first_jet.js) finds 4,410 live **exact-equal-\(t\)** comparisons in the pure case, with ordinary signed first and second moments matched modulo \(13^2\), private eight actual roots, and first nonzero root digit at \(13\). For 3,685 comparisons the regression also finds genuine independent primes \(p\mid t\), \(q\mid h\), both with signed-score and signed-root injectivity on the real eight roots. This is a finite identity test, not a source at an asymptotic exponent. One fixture:
\[
x=(14,184,355,371),\quad x'=(1,106,199,436),\quad
t=-89571438,\quad h=5041231,\quad (p,q,r)=(6197,22811,13).
\]
Here \(\lambda=5\), \(H/13=3\bmod13\), \(Q_+/13^2=12\bmod13\). The raw calculations use exact rational numerator/denominator valuations, not evaluation on a synthetic formal phase.

**Next test:** a later digit or a physical cross-block pairing whose signed test does not reduce to the positive scalar again. The ordinary scalar and the all-deeper-sync part remain open.
