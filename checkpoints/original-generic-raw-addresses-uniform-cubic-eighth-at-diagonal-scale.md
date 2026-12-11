# Actual eighth moments of generic critical raw addresses, uniformly in the cubic

This is a class of actual integer **raw alphabets**, not a statement about a random score-box having few cubes. No frequency cutoff, smoothing, sparse input order, fixed-rank hypothesis, native prime choice, or preselected cubic is needed within the class. It does **not** assign a random law to a container extracted from a given counterexample.

## Result

Fix any deterministic list of \(n\) distinct integer address vectors \(\mathcal D\). Its ambient dimension is unrestricted. Each coordinate takes at most \(H=n^{o(1)}\) distinct integer values on the list (even the coordinate magnitudes do not enter this projection count). Independently choose integer generator values \(g_j\), each with probability at most \(1/U\) at any one value. Assume every resulting raw integer \(x_t=t\cdot g\) lies in \([-M,M]\), where \(M=n^{a+o(1)}\), \(U=n^{a-o(1)}\), for a fixed \(a\ge1\). Subpower slack in either parameter is harmless. Examples are boxes, including Boolean cubes of rank comparable to \(\log n\), with generators drawn over intervals of size \(n^a\) and subpower total side-length. The addresses are chosen before the generators. Define
\[
 T_g(f)=\#\{(t_1,\ldots,t_8)\in\mathcal D^8:\ \textstyle\sum_{i\le4}f(x_{t_i})=\sum_{i>4}f(x_{t_i})\}.
\]
This counts even marked addresses if some raw points coincide. For **all real cubic polynomials with nonzero leading coefficient, chosen after the generators**, 
\[
 \mathbb E_g\,\sup_{f}T_g(f)\ \le\ n^{\max(4,\,6-a)+o(1)}. \tag{1}
\]
More precisely, for each fixed \(\eta,D>0\) the probability of exceeding \(n^{\max(4,6-a)+\eta}\) is \(O_{\eta,D}(n^{-D})\) for large \(n\). This is simultaneous for all integer translates, all subselections, and all complex weights bounded by \(1\) **on the ambient \(n\)-scale**. For real-coefficient score equalities the statement is about their exact count (or the long real-time averaged exponential moment); for integer cubics it bounds the usual one-torus integral. Translation of the raw alphabet just changes the cubic. At critical height \(M=n^{2+o(1)}\) the full moment is \(n^{4+o(1)}\), the diagonal exponent. At intermediate height \(M=n^{a+o(1)}\) with \(1<a<2\) the full exponent is \(6-a<5\). In the critical model \(\mathbb E\#\{t\ne t':x_t=x_{t'}\}\le n^2/U=n^{o(1)}\), since one nonzero coordinate difference determines a generator after conditioning; it is not a gain obtained by collapsing the alphabet. The expectation lower \(T_g(f)\ge n^4\) already follows from matching each marked quartet with itself.

### A full-interval input with uniform coefficient dependence

On the full integer interval \(I=[-M,M]\) let \(P(t)=A t^3+B t^2+C t\), with \(A,B,C\) integers of sizes at most \(M^{O(1)}\), \(A\ne0\). Then \(T_8(I;P)\ll M^{5+o(1)}\) uniformly given the fixed polynomial-height exponent. Here is a short differencing proof to ensure that parameter-dependent constants cannot invalidate the later maximum. Nonzero binary difference \(P(x)-P(y)=s\) gives the divisor \(h=x-y\mid s\) and at most two \(y\) per \(h\). Zero difference has \(O(M)\) choices. Thus the full fourth moment is \(O(M^{2+o(1)})\). Write \(F(\theta)=\sum_{x\in I}e(\theta P(x))\) and \(r_4(s)\) for the number of signed \(2\)-versus-\(2\) words with difference \(s\), so \(\sum_s r_4(s)=O(M^4)\) and \(r_4(0)\ll M^{2+o(1)}\). Cauchy–Schwarz on the first difference in \(|F|^2\) gives the pointwise inequality
\[
 |F(\theta)|^4\le O(M)\sum_{h,k}\sum_{x\ {\rm live}}e\big(\theta hk[6A x+3A(h+k)+2B]\big).
\]
The full right-hand sum is real nonnegative (before expansion it is a sum of squared norms); the live indicator imposes all four true interval vertices. Multiply by \(|F|^4\) and integrate. For nonzero \(s\) there are only \(M^{o(1)}\) triples \(h,k,x\) matching \(s\), since \(hk\mid s\) and then \(x\) is unique. For \(s=0\) there are \(O(M^2)\), including zero shifts. This proves the stated eighth bound without assuming uniformity of a fixed-coefficient error.

### All fixed joint moments, by the rank gained at each original word

Take a fixed positive integer \(k\) and expand \(\mathbb E T_g(P)^k\) into \(k\) ordered actual octets. Read the address rows octet by octet. Let \(m_i\in[0,8]\) be the increase in rational row rank at octet \(i\); set \(R=\sum_i m_i\). Over all these ordered arrays with this rank profile there are at most
\[
 C_k n^R H^{(8k)^2}=n^{R+o_k(1)}
\]
choices: choose the \(R\) true basis rows at their first independent positions; a coordinate projection to rank-many columns is injective on their rational span, hence the number of possible dependent address rows is at most \(H^R\). Select the first invertible minor once the rows are fixed. No union over ambient coordinate choices and no estimate of the cardinality of the difference box is used.

For each fixed array, freeze all generators except \(R\) pivot columns of its full row basis. The physical integer readings on the \(R\) selected independent rows uniquely determine the remaining generators, so the probability per such readings vector is at most \(U^{-R}\). This is a bound on joint atoms; we do not claim that successive raw readings are independent. Count admissible integer reading vectors chronologically. Once the earlier basis readings are fixed, all eight entries of the next octet are affine rational functions of that octet's \(m=m_i\) new readings, and their linear coefficient map has rank \(m\) (it includes those new rows). Every actual coordinate is integral and in \(I\).

* For \(m\le4\), use \(O(M^m)\).
* For \(m=5\), the cubic equation is a **nonzero polynomial** in the five readings, even after the old readings were fixed. In fact a subspace \(W\subset\mathbb Q^8\) where the homogeneous diagonal cubic \(\sum_{j=1}^8 \epsilon_j z_j^3\) vanishes identically has dimension at most four. Ignore identically zero slots; choose one vector \(u\in W\) nonzero on all remaining slots. Polarization makes the nondegenerate diagonal form \(\sum_j\epsilon_j u_j z_j z'_j\) zero on \(W\times W\); hence \(2\dim W\) does not exceed the number of supported slots. This proves the claim for every five-dimensional linear image after taking the leading cubic part. By elementary polynomial zero counting on the integer grid, at most \(O(M^4)\) new reading vectors satisfy it; coefficient size/denominators are immaterial.
* For \(m\ge6\), the new readings determine an injective eight-coordinate map, and the actual eight entries satisfy the scalar equality in \(I\). Thus the number of admissible new-reading vectors is at most \(T_8(I;P)\ll M^{5+o(1)}\), regardless of the rational affine dependence on previous words.

Combine the physical count, the address count and the joint-atom bound. For one octet the resulting exponents of \(n\) are at most \(m\) for \(m\le4\), \(5-a\) for \(m=5\), \(6-a\) for \(m=6\), \(7-2a\) for \(m=7\), and \(8-3a\) for \(m=8\). For every \(a\ge1\) their maximum is \(\max(4,6-a)\). Multiplying for the \(k\) consecutive original octets and summing over the bounded number of rank profiles yields
\[
 \mathbb E T_g(P)^k \le n^{k\max(4,6-a)+o_k(1)}. \tag{2}
\]
This high-moment step is why the subsequent post-selection costs no fixed power. It is not an assertion that events from different octets were independent.

### Every real cubic, including post-selected translations

For any actual octet let \(D=(\Delta_3,\Delta_2,\Delta_1)\) be its integer vector of signed power-sum defects, with \(|\Delta_j|\ll M^j\). Given any real cubic with coefficient vector \(v=(A,B,C)\), \(A\ne0\), all its real equalities have \(D\in v^\perp\). The rational span of those true defect vectors has dimension at most two. It has a perpendicular integer vector \(v'\) of size \(O(1+M^5)\) with first entry nonzero: for rank two take the cross product of two basis defects, proportional to \(v\); for rank one take \((\Delta_2,-\Delta_3,0)\) or \((\Delta_1,0,-\Delta_3)\), since a nonzero defect supported only on coordinate 1 cannot occur there; for rank zero take \((1,0,0)\). Hence a polynomial-height integer cubic from a deterministic menu of \(O((1+M)^{15})\) templates counts **at least** all the equalities of the chosen cubic. No regularity or size restriction on its original real coefficients is needed.

Apply (2) and Markov to the finite menu. Taking \(k\) depending on \(\eta,D,a\) gives the claimed tail probability, and Hölder's inequality for the finite maximum, followed by arbitrarily large fixed \(k\), gives (1). Absolute values of all bounded weights in the exact expansion are dominated by the same count; deleting roots cannot increase the unweighted count.

### Frontier

If a genuinely difficult \(n\)-root input is modeled by a short-address linear family with critical independent integer generators, simultaneous power-scale excess above \(n^4\) is superpolynomially rare in that generator ensemble. This separates a large genuine raw-input class from the open arbitrary-input theorem. A container inferred *from* a high moment, or a family with prescribed arithmetic relations among generators, need not have this law. The proof establishes no uniform result for such exceptional generators.
