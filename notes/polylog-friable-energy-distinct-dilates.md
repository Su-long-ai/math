# A distinct-dilate receiver with the entire dependent block removed

2026-12-15 UTC. **Conditional global receiver, not a
bound for the remaining covariance.** This uses the
actual extremal-height envelope, positive Fourier
coefficients only where justified, and genuine factors.

Fix \(\beta\in(2/3,3/4)\). With the smoothness cutoff
frozen as in [the primitive envelope](polylog-friable-energy-primitive-envelope.md),
take an extremizing height \(T\) and let \(E\) be its
actual energy. Thus for \(Z\le T\) the full positive
smooth stock at height \(Z\) has energy at most
\(E(Z/T)^\beta\). To test the target, one may assume
a polynomial-sized height and \(E\ge T^\beta\).

Put \(D=T^\gamma\) for fixed \(0<\gamma<1\),
\(U=\mathcal S(yD;y)\cap[D,yD]\), and
\(V=\mathcal S(T/D;y)\).
Every true smooth root at height \(T\) at least \(D\)
has one of these factorizations by the first prime-factor
prefix reaching \(D\). The product inventory has actual
integer support at heights up to \(yT\), with divisor-many
representations. Roots below \(D\) have \(L^4\) norm
at most \(E^{1/4}(D/T)^{\beta/4}=o(E^{1/4})\).
By nonnegative coefficient majorization, the Fourier sum
\(F=\sum_{u\in U}F_u\), \(F_u(\theta)=\sum_{v\in V}e(uv\theta)\),
therefore satisfies \(\int|F|^4\ge(1-o(1))E\).
This is an energy comparison, not pointwise Fourier
monotonicity.

## 1. Remove all large shared multiplier gcds, not just the diagonal

Take \(G=T^\kappa\), \(0<\kappa<\gamma\), or
\(G=T^{o(1)}\) growing fast enough to absorb every fixed
Rankin/divisor subpower loss below. Decompose \(|F|^2\)
as the sum of \(B+C\), where \(B\) retains ordered
\(u,u'\) with \((u,u')\ge G\), and \(C\) the others.
In particular \(B\) contains every repeated multiplier.
Write \(F_g=\sum_{u\in U:g\mid u}F_u\).
The finite Fourier coefficients of \(B\) are nonnegative
and coefficientwise bounded by those of
\(\sum_{g\ge G,\ g\ {\rm smooth}}|F_g|^2\).
Indeed take \(g=(u,u')\) for every marked pair; the larger
sum only adds nonnegative word counts. Parseval and then
Minkowski give
\[
 \|B\|_2\le\sum_{g\ge G,\ g\ {\rm smooth}}\|F_g\|_4^2
      \le E^{1/2}T^{o(1)}
                         \sum_{g\ge G,\ g\ {\rm smooth}}g^{-\beta/2}
      \le E^{1/2}T^{o(1)} G^{1/3-\beta/2}.
\]
For the middle inequality divide all roots by \(g\).
They then have height at most \(yT/g\le T\);
factor multiplicities are uniformly subpower.
The cutoff remains frozen. The last step is Rankin at
\(1/3\), and uses \(\beta/2>1/3\).
Thus \(C\) alone has squared \(L^2\) norm
\(\ge(1-o(1))E\). No assumption about diagonal domination
of individual Fourier values was made.

## 2. The remaining genuine dilate-difference covariance

Let \(r(h)\) be the ordered physical difference count of
the short \(V\)-stock. For a pair \(u,u'\) in \(C\), set
\(g=(u,u')\), \(l=u/g,l'=u'/g\). Then Cauchy on the
actual multiplier pairs followed by real orthogonality gives
\[
 \|C\|_2^2\le |U|^2
       \sum_{\substack{u,u'\in U\\(u,u')<G}}
             \int|F_u|^2|F_{u'}|^2
  = |U|^2\sum_{\substack{u,u'\in U\\(u,u')<G}}
             \sum_{h\in\mathbb Z}r(lh)r(l'h).
\]
The \(h=0\) contribution is
\(T^{2/3+2\gamma/3+o(1)}\), below a putative \(E\)
when \(0<\gamma<\tfrac32(\beta-2/3)\).
Both \(l,l'\) in the other terms are genuine smooth
and at least \(D/G\), with \((l,l')=1\).
The same actual short gap \(h\) ties the two dilates.

For example, let \(P_D\) be the sum of \(r(d)^2\)
on actual nonzero differences having a smooth divisor
in \([D/G,yD]\). Row and column sums of the nonnegative
difference-to-difference pairing matrix are at most
\(D^{1/3}T^{o(1)}\): for fixed \(d=l h\), there are
only divisor-many \(l\); after fixing \(l\) and dyadizing
\(l'\), smooth choices of \(l'\) and of \(g\) cost
at most \((l')^{1/3}(yD/l')^{1/3}T^{o(1)}\).
The same argument with the other index fixes the
column sum. Schur therefore gives the sufficient bound
\(\|C\|_2^2\ll T^{2/3+2\gamma/3+o(1)}+D T^{o(1)}P_D\).
A power estimate \(P_D\ll E(V)D^{-(1-\beta)-\epsilon}\)
would suffice via \(E(V)\le E D^{-\beta}\), but no such
estimate follows from mere marginals or the currently
proved unweighted gap-pair bound.

The row proof discards the exact \((l,l')=1\) requirement;
a more precise mixed covariance estimate could succeed
even if the last sufficient projected-square estimate
failed. The next falsifiable test is an upper with the
same true \(h\) and almost full-height disjoint smooth
ratios, after charging all divisor-owner labels.


## 3. Exact synthetic separation from the Cauchy stage

**Genuine smooth proportionality labels; deliberately
nonsmooth short roots.** Set \(\beta=.74,\gamma=.05\),
\(W=T/D\), \(A=W/(100yD)\), and
\[
 a=\frac{\beta(1-\gamma)-\gamma/3}{1-2\gamma},
 \quad r=\lfloor a\log A/\log6\rfloor,\quad n=2^r,\quad E_0=6^r.
\]
Here \(a<\log_8 6\). Choose \(r\) independent positive
increments from intervals each of length \(\asymp A/r\)
with total at most \(A\). Their binary chart \(B\) has
\(n\le A^{1/3}\) points and exact energy \(E_0\) with
probability \(1-o(1)\): a nonzero digit relation in
\(\{-2,-1,0,1,2\}^r\) fixes one increment, and the
union costs \(5^rA^{-1+o(1)}=o(1)\).

The chart satisfies all \(J\)-index AP caps
\(T^{o(1)}J^{1/3}\). Include an independent chart
translation. For any fixed \(k\) affinely independent
addresses, each particular \(k\)-tuple of outputs has
probability \(A^{-k+o(1)}\) by conditioning outside a
pivot set of \(k\) variables. The expected independent
tuples in an AP of length \(J\le A\) are at most
\((nJ/A)^k T^{o(1)}\). If \(M\gg2^k\) addresses hit it,
they supply \(\gg M^k\) independent tuples, since an
affine subspace of dimension \(j\) has at most \(2^j\)
binary points. Use \(nJ/A\le J^{1/3}\), Markov with
large fixed \(k\), and a union over physical APs.
Intersect longer APs with the ambient interval first.

The actual smooth bank \(U\) has \(m=D^{1/3+o(1)}\)
multipliers and contains two cross-coprime banks of
this order (disjoint top-prime palettes and disjoint
small prime powers to put the products into \([D,3D]\)).
For each \(\ell\in U\) take independent translations
\(t_\ell\), coprime to \(\ell\), in a fixed physical
interval of length \(\asymp W\) around \(W/2\). Put
\(V_*=\bigcup_{\ell\in U}(t_\ell+\ell B)\).
The maximal translation atom is \(W^{-1+o(1)}\).
There are no inter-lane collisions and no actual
frozen-cutoff smooth points with probability \(1-o(1)\),
by the atom bound and true smooth count.
The AP cap transfers: each lane occupancy is
\(\le T^{o(1)}J^{1/3}\), and the sum of their
expectations is at most \(T^{o(1)}mnJ/W\).
Use independent bounded-variable Chernoff and
\(mn\le W^{1/3}\), then union over the physical APs.

Each \(\ell\) has \(r_{V_*}(\ell h)\ge r_B(h)\)
for every literal \(h\ne0\). Thus the good covariance
of §2 is at least \(m^{2-o(1)}(E_0-n^2)\) even on
coprime label pairs with nonzero unit line intercept.
Indeed the intercept
\(c=\ell't_\ell-\ell t_{\ell'}\) is coprime to
\(\ell\ell'\) on those pairs, because the translations
are units at their own slopes.

For \(E(V_*)\), a nonzero signed coefficient of any
independent translation costs \(W^{-1+o(1)}\);
all balanced words live in one lane or pair opposite
signs in each of two lanes. One lane contributes \(mE_0\).
In two distinct lanes a formal digit equation
\(\ell e=\ell'e'\), \(e,e'\in\{-1,0,1\}\), forces
both digit differences zero. Nonformal digit equations
cost \(A^{-1+o(1)}\) by conditioning on an increment.
All error contributions, including \(m^2 n^2\),
are strictly below \(mE_0\) at these parameters.
So \(E(V_*)=W^{\beta+o(1)}\) while by Schur the marked
projection \(P_D\) has the same leading exponent.
Optional independent diffuse filler gives the full
\(W^{1/3+o(1)}\) cardinality, with AP cap and energy
\(W^{2/3+o(1)}\) (delete any actual smooth hits).
Use \(L^4\) Minkowski to add it.

### The same model's actual product energy stays low

Use the very same labels in the full product sum
\(\sum_{u,\ell,b}e(u(t_\ell+\ell b)\theta)\).
A nonzero translation coefficient costs \(W^{-1+o(1)}\)
even after fixing all other data. Otherwise a word
has one or two lanes. In two lanes, each matches
opposite signs with the same outer \(u\). Their digit
difference equation uses \(u\ell,u'\ell'\). Unequal
products require both formal differences zero;
equal products give only \(m^{2+o(1)}\) label quadruples
by the integer divisor bound, and contribute \(E_0\)
each. In one lane, the four outer labels must have
equal signed pair sums. All equal labels give \(E_0\)
digit choices; if two distinct labels match across
the signs, there are at most \(n^2\); otherwise each
digit is either present in all four slots or absent
in all, giving \(n\). Nonformal digit matches again
cost \(A^{-1+o(1)}\). Thus the full product energy is
\[
   \ll T^{o(1)}(m^2E_0+T^{2/3})
       =T^{\beta-\gamma(\beta-1/3)+o(1)} .
\]
The optional diffuse filler after multiplication by
\(U\) still costs \(T^{2/3+o(1)}\): unbalanced sample
owners cost \(W^{-1+o(1)}\); one balanced owner has
at most \(m^3\) outer words, two matched owners at
most \(m^2\). Then use \(L^4\) Minkowski. Simultaneous
Markov with subpower slack gives every required upper.
Meanwhile the Cauchy-weighted covariance
\(|U|^2m^{2-o(1)}(E_0-n^2)\) is
\(T^{\beta+\gamma(1-\beta)-o(1)}\).
So this obstruction is specifically to the positive
receiver of §2, not to the signed correlation before
Cauchy or to the full smoothness of the real stock.

[Exact branch replay](https://github.com/Su-long-ai/math/actions/runs/49636685410/job/152872159230)
checked the factor identity and coefficientwise block
domination on four genuine smaller stocks; the synthetic
asymptotic separation follows from the argument above.


## 4. Signed cleanup of close outer slope pairs

There is a proved reduction **before** the above Cauchy
cost. For a good ordered outer pair \(a=(u,v)\), set
\(F_a(\theta)=F_u(\theta)\overline{F_v(\theta)}\).
By the Schur estimate of §2 without any improvement
on \(P_D\), their separate squared norms satisfy
\[
 \sum_{a}\|F_a\|_2^2
       \ll T^{o(1)}[T^{2/3}+D^{1/3}E(V)].
\]
For fixed \(a\), at most
\(D^{1/3+o(1)}\max(1,K/D)^{1/3}\) other pairs
\(b=(u',v')\) can have \(|uv'-vu'|\le K\):
choose the true \(u'\), then \(v'\) lies in a physical
interval of length \(O(K/D)\), so the literal AP cap
applies. The same holds for column degree because the
condition is symmetric.
Using \(2|\langle F_a,F_b\rangle|
\le\|F_a\|_2^2+\|F_b\|_2^2\), the complete close-slope
Gram contribution is \(o(E)\) whenever
\[
     K=D^{1+3\lambda},\qquad 0<\lambda<\beta-2/3.
\]
Indeed its two bounds are
\(T^{2/3+o(1)}D^{1/3+\lambda}\) and
\(E D^{2/3+\lambda-\beta+o(1)}\); both are below
the putative energy for the original permitted \(\gamma\).
This pays the same-ratio block as well, without
multiplying by \(|U|^2\). One can also pay same ratios
directly by grouping primitive \((l,l')\); at subpower
\(G\), each ratio has only subpower common-dilation
owners, and the sum of separate norm squares already
suffices. The remaining signed task concerns actual
independent, well separated outer slope pairs, not
mere single-dilate covariance.
