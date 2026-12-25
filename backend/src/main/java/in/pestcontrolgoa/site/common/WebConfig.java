package in.pestcontrolgoa.site.common;

import java.time.Duration;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.CacheControl;
import org.springframework.web.servlet.config.annotation.ResourceHandlerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/** How long browsers may keep each kind of file. */
@Configuration
public class WebConfig implements WebMvcConfigurer {

    private static final String SITE = "classpath:/static/";

    @Override
    public void addResourceHandlers(ResourceHandlerRegistry registry) {
        /* these names change with every build, so they can be kept for good */
        registry.addResourceHandler("/assets/**").addResourceLocations(SITE + "assets/")
                .setCacheControl(CacheControl.maxAge(Duration.ofDays(365)).cachePublic().immutable());
        registry.addResourceHandler("/fonts/**").addResourceLocations(SITE + "fonts/")
                .setCacheControl(CacheControl.maxAge(Duration.ofDays(365)).cachePublic());
        registry.addResourceHandler("/*.webp", "/*.svg", "/*.png").addResourceLocations(SITE)
                .setCacheControl(CacheControl.maxAge(Duration.ofDays(30)).cachePublic());
        registry.addResourceHandler("/**").addResourceLocations(SITE).setCacheControl(CacheControl.noCache());
    }
}
