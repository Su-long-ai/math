# A two-binary source-adaptive test for the difference of opposite true readings

**Local receiver, no capture supply.** On the original cells \(i=(z,t)\), \(s=z-t\bmod p\), and \(W=\sum_i m_i^2\) of the [fixed-curve opposite receiver](support-astra63-old-prime-two-reading-fixed-curve.md), allow a bounded-degree polynomial test of degree at most two in \(\Delta=l'-l\), with coefficients rational in the actual source ratio \(r=u_1/u_2\) of its two binary sums. The test may vary arbitrarily from cell to cell and must be defined and not identically zero in \(\Delta\) at each counted source. This includes **any** defined rational \(R(r)\) in the adaptive test \(\Delta=R(r)\). For all real original marked owners on which the old readings are regular, the upper is \(O(Ln^2\sqrt W+Ln^4)\), with constants depending on the degree bound. Passing the ratio through one arbitrary prescribed finite-level chart is allowed by a list of bounded size; arbitrary per-source coefficients are not.

## Geometry

If there were a good product of source and target irreducible curves, then for a fixed generic source the actual difference \(\Delta\) is a root of one fixed nonzero polynomial of degree at most two on the target curve. Therefore this difference is constant on that target curve. Evaluating it at any one fixed good target makes it a rational function \(h\) of the varying source point, and it has degree at most two over \(K(r)\) as an algebraic element, where \(K=\overline{\mathbb F}_p\). If \(r\) is constant, or \(h\equiv0\), the fixed-shift/equality proof already excludes the product. We may take \(r\) nonconstant and \(h\not\equiv0\), and work on the open where both readings are defined and the specialization is nonzero.

Writing \((A,A',C,C')\) in the opposite convention, the identity is the sum of the cubic difference determinant and \(h(A-C)(A'-C')\), up to simultaneous signs. At each fixed generic source, \(h\ne0\), so the degree-four leading target term is \(hCC'\). This makes the target projections onto and balanced, exactly as in §1 of the referenced note. A target special-special corner forces a centered linear relation \(u_2=c u_1\) on the source from that top term, contrary to nonconstant \(r\). Otherwise the two target offcorners force the source linear plane
\[
                 r_2=\alpha u_1+\beta u_2,\qquad
                 r_1=\gamma u_1+\delta u_2,\qquad
                 \beta^2=\gamma^2=-1/3 ,
\]
with the four coefficients nonzero (here \(r_j\) denote the binary raw differences, not the ratio \(r\)). It is balanced with both opposite offcorners, by the linear-plane pole argument of the same note. The Cramer proof disposes of \(\kappa\ne0\) without reverse data. The pure system must have rank one, giving
\[
                   \alpha\delta=4\beta\gamma,\qquad
                   s/t=-3\alpha^3/(8\beta).                       \tag{1}
\]

At a source offcorner \(r=u_1/u_2\) has a zero or pole of order **three times** the raw pole order \(m\): the special sum has zero order \(2m\), the other sum pole order \(m\). Since \(h\) descends to an extension of degree \(\le2\) of \(K(r)\), a strictly positive vanishing order at either of these places is at least \(3m/2>m\). Indeed in the intermediate function field \(K(r,h)\), the ramification index over the rational place is at most two, including inseparable cases; on the full source normalization these orders have the same additional ramification multiplier. For a rational \(R\) the inequality is immediate. Thus at each source offcorner either \(h\) has finite nonzero value or pole, and its quartic term wins, or it vanishes past order \(m\), and the cubic determinant wins. This comparison uses the whole original exact affine pullback, without forcing \(h\) to be the same branch at the two places.

If the two reverse leading terms are quartic, use the pure reciprocity calculation in §3 of the fixed receiver. If both are cubic, use the two opposite-corner equations (3)–(4) of the [unknown-equality receiver](support-astra63-unknown-common-double-swap-receiver.md). Both leave only fixed finite level ratios. In the mixed case, reverse the block labels as needed so the second-special source corner is quartic and the first-special one cubic. At the second-special corner \(r_2\sim2H\), the source plane gives \(u_1\sim(2/\alpha)H,\ r_1\sim(2\gamma/\alpha)H\); the reverse quartic linear equation is \(d_1=\gamma'v_1+\delta'v_2\), with \((\gamma')^2=-1/3,\ \delta'=(3/2)\alpha^2\gamma'\). At the first-special source corner \(r_1\sim2H\), its reverse cubic equation is the first one of (3) there with \(B=\beta/\delta=\alpha/(4\gamma)\). Evaluate at the target first-special corner \(v_2\sim J d_1,\ d_2/v_2\to\zeta\), \(\zeta^2=-1/3\). Its linear equation gives \(J=1/\delta'\), and its cubic equation gives
\[
                         -2BtJ+\zeta t J^2+3B^2s\zeta=0 .
\]
Substituting (1), then dividing by \(t\) and multiplying by \(\alpha^4\), yields
\[
              \frac{27\zeta}{128\beta}(\alpha^3)^3
                         -\frac{\alpha^3}{3\gamma\gamma'}-\frac{4\zeta}{3}=0 .
\]
This is a nonzero cubic; \(\beta,\gamma,\gamma',\zeta\) each have only two possible values. It forces \(s/t\) into a bounded set independent of the coefficients of the adaptive relation. The opposite mixed case gives its reciprocals. This completes product exclusion.

## Original physical counts

The extra fixed finite level-ratio list costs \(Ln^4\) by the same raw residue cap and complementary true integer divisor as before. An undefined/non-test specialization is simply outside the scope; we do not pay a possibly large ratio fibre as though it were small. For any defined nonzero specialization the row polynomial is nonzero: with free target simultaneous special-special ratio, \(\Delta\) tends to zero at a nonzero first order for a generic choice, so is not a constant rational function of the target. Clearing the bounded-degree source coefficients and the two secant denominators gives uniformly bounded-degree equations in both physical residue shores. The original collision and dyad argument now applies unchanged. The conclusion includes unions of a bounded list and any physically signed weight dominated by one; it concludes nothing about whether the original moment surplus satisfies such an early test.
