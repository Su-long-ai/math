# Balanced physical quadratic deformations and the real rational-arc veto

**Proved:** a uniform first absolute price for an arbitrary family of actual quadratic deformations. Its frequency inventory is the original real book, even at an old selected displacement. A quadratic residue-class compression gives a countervailing positive lower on a sufficiently thin rational comb. No assertion that a dominant angular level is concentrated on any such thin comb is made. The unrestricted scalar eighth moment remains open.

Let \(f(X)=aX^3+bX^2+cX+e\) and \(G(X)=\alpha X^2+\beta X+\gamma\) be fixed integral polynomials with \(a\alpha\ne0\). Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(e(t)=\exp(2\pi i t)\). Write \(L=M^{o(1)}\) for divisor losses with fixed polynomial height exponents. A probability density \(\mu\) on the circle may be any nonnegative density. In particular it can be the actual normalized weight \(|F(\theta)|^4|F(\theta+d)|^4/H(d)\), with the actual old displacement \(d\) fixed. For that choice,
\[
 \|\widehat\mu\|_{\ell^1}\le n^8/H(d).
 \tag{1}
\]
For the general estimate a missing norm below is interpreted as infinity.

## 1. Cross-deformation frequency budget

Let \(\mathcal H\) be any set of \(J\) distinct integers of polynomial height, and for each \(h\in\mathcal H\) let \(|w_{h,x}|\le1\) be any table independent of \(\theta\). Then
\[
 \int\frac1J\sum_{h\in\mathcal H}
       \left|\sum_{x\in A} w_{h,x}e(\theta(f(x)+hG(x)))\right|^2d\mu(\theta)
 \ll L\left(
    n+\min\left\{\frac{\|\widehat\mu\|_1}{J},
                  \frac{n\|\mu\|_2}{\sqrt J}\right\}\right).
 \tag{2}
\]
There is no requirement that the \(h\)'s form a progression and no low-fold assumption. The first term on the right even has an absolute constant with no divisor loss; the displayed form is convenient here.

Indeed put \(d_*=f(x)-f(y)+h(G(x)-G(y))\). The \(d_*=0\) terms are \(O(nJ)\) since \(f+hG\) is a cubic for every \(h\). For nonzero \(d_*\), put \(u=x-y\ne0\), \(v=x+y\), \(t=\alpha v+\beta\). Then \(u\mid d_*\) and
\[
 4\alpha^2 d_*/u
  = \alpha^2 a u^2+3a(t-\beta)^2+
                  4b\alpha(t-\beta)+4c\alpha^2+4\alpha^2 ht .
\]
Terms with \(t=0\) are an exact reflection with \(O(n)\) choices per \(h\). Otherwise \(t\) divides
\[
 R=4\alpha^2 d_*/u-\alpha^2 a u^2-3a\beta^2+4b\alpha\beta-4c\alpha^2 .
\]
If \(R=0\), the original identity and \(t\ne0\) give
\[
               4\alpha^2h=-3at+6a\beta-4b\alpha .
\]
Consequently **over all the frequencies together**, every actual \((x,y)\) yields at most one exceptional \(h\). Moreover for each fixed \(h\) the exceptional raw sum \(v\) is fixed, leaving at most \(n\) pairs. Thus the entire exceptional board costs \(O(nJ)\) (also at most \(n^2\)), not a cost at every frequency. All remaining representations of a given nonzero \(d_*\), over the **whole bank** of \(h\)'s, number \(L\): choose \(u\mid d_*\), then \(t\mid R\), and recover \(x,y,h\). Expanding the square and using \(|\widehat\mu|\le1\) pays \(O(n)\) for the exceptions. The generic contribution costs \(L\|\widehat\mu\|_1/J\), or \(L n\|\mu\|_2/\sqrt J\) by Parseval and at most \(J n^2\) distinct frequencies. Formula (1) is just the original signed expansion with all eight weights of modulus one.

## 2. A positive derivative-comb obstruction

Let \(p\) be odd prime, \(p\nmid\alpha\), \(p\mid D\), and suppose the actual residue loads of \(G(A)\) obey
\[
 E_p=\sum_{r\bmod p}\#\{x\in A:G(x)\equiv r\bmod p\}^2\le L n^2/p.
 \tag{3}
\]
This holds for typical \(p\le n\) at every fixed polynomial prime scale, by the degree-two fibres and divisor averaging of the nonzero *raw* differences before choosing \(p\). Fix an actual \(\theta_0\), a true amplitude \(V>0\), and an integer \(K\ge1\), all before the samples within the grid. Consider the real set
\[
 E=\{\theta=\theta_0+a/D+\xi \pmod 1:
       (a,p)=1,\quad |\xi|\le c_f V/(\sqrt{L}\,n M^2 DK),
       \quad |F(\theta)|\ge V\}.
\]
Then
\[
 \mu(E)\ll \frac{Lp}{V^2}
       \left(n+\min\left\{\frac{\|\widehat\mu\|_1}{Kp},
                    \frac{n\|\mu\|_2}{\sqrt{Kp}}\right\}\right).
 \tag{4}
\]
Retaining the exact constants gives the same conclusion with an adjusted \(L\). The grid may be wholly unrelated to the original weighting \(d\).

For the proof use the \(K(p-1)\) different actual integers
\[
                   h_{k,j}=(kp+j)D/p,\qquad 0\le k<K,\quad 1\le j<p,
\]
and the constant coefficient \(w_{h,x}=e(-\theta_0 hG(x))\). At any actual point of \(E\), put \(v_r=\sum_{G(x)\equiv r}e(\theta f(x))\). If the perturbation \(\xi h_{k,j}G(x)\) is temporarily removed, the tested sum is
\[
                  Z_j=\sum_{r\bmod p}v_r e_p(aj r).
\]
The missing zero frequency is exactly \(F(\theta)\). Since \(G\bmod p\) has \((p+1)/2\) possible outputs, finite Parseval and Cauchy give
\[
   p^{-1}\sum_{1\le j<p}|Z_j|^2
        =\sum_r|v_r|^2-|F(\theta)|^2/p
        \ge \frac{p-1}{p+1}\frac{|F(\theta)|^2}{p}.
\]
This is a positive **nonzero** lower, not an absolute-value sum of signed sidebands. To control the real perturbation expand \(e(\xi h_{k,j}G(x))-1\) in its absolutely convergent series. For the \(m\)-th term use the Fourier transform of the actual residue sums with coefficients \((G(x)/C_G M^2)^m\), whose normalized squared norm is at most \(E_p\) by Parseval; the additional \((k+j/p)^m\) costs at most \(K^m\). Summing the series in this \(j\)-norm gives error \(O_G(|\xi| M^2DK\sqrt{E_p})\). The definition of \(E\) therefore retains a lower \(\gg V^2/p\) for every block \(k\). Integrate over the actual \(E\) and apply (2) to all \(K(p-1)\) integers. This proves (4).

In the **critical near-sixth low-fold model** one can also replace the right side by \(Lnp/V^2\), including \(K=1\): each fixed \(h\ne0\) already satisfies the stronger \(\int|F_{h,\theta_0}|^2 d\mu\ll Ln\). To see this, bound one old fourth power by \(n^4\), then expand the other fourth power and the two deformed slots. A surviving pair must have
\[
      h(G(x)-G(y))\in 3f(A)-3f(A),
      \qquad |h(G(x)-G(y))|\ll_G |h|M^2 .
\]
The [all-grid theorem](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md) gives at most \(Ln\) possibilities at stride \(|h|\) and \(K=O_G(1)\) (independently of the size of \(h\) at polynomial height). A nonzero value has divisor-many representations, the zero difference has \(O(n)\), and the complementary true binary convolution costs \(T_4\le Ln^2\). Since \(H(d)\ge n^{6-o(1)}\) this gives the assertion. Allowing a fixed rebase \(\theta_0\) does not change this support argument.

## 3. Exact limit of the conclusion

A rational grid has a common rebase in (4). A dominant level can occupy \(1/L\) of all grid cosets with bright teeth without concentrating in a narrow interval of rebases. Replacing \(\theta_0\) by a different base for every sampled point invalidates the fixed coefficients in (2). Averaging an exact old comb instead of the full true circle admits aliases of the deformed scores: even if the old lag vanishes, \(D\) can divide \(h(G(x)-G(y))\) without the true quadratic difference being zero. Neither ring orthogonality nor the positive lower above erases those aliases. Thus the result is a real veto for one prescribed narrow comb (or a budgeted union), not a claimed global \(n^5\) inequality.

[Finite regression](../experiments/support-astra63-quadratic-deformation-bank.py) tests the literal factor identity, exceptional bank multiplicities, finite quadratic-image Parseval, and real aperture stability. It is a diagnostic, not an asymptotic proof.
